import {findPathDescriptor} from './utils/find-path-descriptor.js';
import {getModule} from './utils/get-module.js';
import {getRegexMatches} from './utils/get-regex-matches.js';

function toSource(path, template) {
    return {
        src: {
            type: 'code',
            obj: template
        },
        path
    };
}

class BasePrecompiledLoader {
    precompiled;

    /**
     * Retain the precompiled template map by reference.
     *
     * @param {Object.<string, Object>} [precompiled={}]
     *     Template descriptors indexed by template name or dynamic dependency key.
     */
    constructor(precompiled = {}) {
        this.precompiled = precompiled;
    }

    /**
     * Return a precompiled source descriptor, or null to let another loader resolve it.
     *
     * @param {string} name
     *     Template name to look up in the precompiled template map.
     * @returns {?Object}
     *     Descriptor containing src.type, src.obj, and path, or null when the
     *     requested name is absent from the template map or requires lazy loading.
     */
    findSource(name) {
        if (!(name in this.precompiled)) {
            return null;
        }

        const template = this.precompiled[name];
        if (typeof template.path !== 'string' || typeof template.module === 'function') {
            return null;
        }

        return toSource(template.path, template.module);
    }
}

export class WebpackPrecompiledLoader extends BasePrecompiledLoader {
    async = false;

    getSource(name) {
        return this.findSource(name);
    }
}

export class AsyncWebpackPrecompiledLoader extends BasePrecompiledLoader {
    async = true;
    #registerDependencies;
    #registerMissingAddons;

    constructor(
        precompiled,
        registerDependencies,
        registerMissingAddons
    ) {
        super(precompiled);
        this.#registerDependencies = registerDependencies;
        this.#registerMissingAddons = registerMissingAddons;
    }

    getSource(name, callback) {
        const source = this.findSource(name);
        if (source) {
            this.#registerMissingAddons();
            callback(null, source);
            return;
        }

        const match = findPathDescriptor(this.precompiled, name);
        if (!match) {
            callback(null, null);
            return;
        }

        const {module: templateModule, path} = match;
        if (typeof templateModule !== 'function') {
            this.#registerMissingAddons();
            callback(null, toSource(name, templateModule));
            return;
        }

        const captures = typeof path === 'string' ? [] : getRegexMatches(name, path);
        Promise.resolve().then(() => templateModule(...captures)).then(template => {
            const {__nunjucks_precompiled_template__, __nunjucks_module_dependencies__} = getModule(template);
            if (__nunjucks_module_dependencies__) {
                this.#registerDependencies(__nunjucks_module_dependencies__);
            }
            return toSource(name, __nunjucks_precompiled_template__);
        }).then(
            source => callback(null, source),
            error => callback(error instanceof Error ? error : new Error(String(error)), null)
        );
    }
}
