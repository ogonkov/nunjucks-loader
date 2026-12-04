import type {CallbackPrecompiledLoader, PrecompiledLoader} from 'nunjucks/browser/nunjucks-slim.js';

import type {CompiledTemplate, PrecompiledSource, PrecompiledTemplates, RuntimeDependencies} from './types.js';
import {findPathDescriptor} from './utils/find-path-descriptor.js';
import {getModule} from './utils/get-module.js';
import {getRegexMatches} from './utils/get-regex-matches.js';

function toSource(path: string, template: CompiledTemplate): PrecompiledSource {
    return {
        src: {
            type: 'code',
            obj: template
        },
        path
    };
}

abstract class BasePrecompiledLoader {
    precompiled: PrecompiledTemplates;

    /**
     * Retain the precompiled template map by reference.
     */
    constructor(precompiled: PrecompiledTemplates = {}) {
        this.precompiled = precompiled;
    }

    /**
     * Return a precompiled source descriptor, or null to let another loader resolve it.
     */
    protected findSource(name: string): PrecompiledSource | null {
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

export class WebpackPrecompiledLoader extends BasePrecompiledLoader implements PrecompiledLoader {
    readonly async = false;

    getSource(name: string): PrecompiledSource | null {
        return this.findSource(name);
    }
}

export class AsyncWebpackPrecompiledLoader extends BasePrecompiledLoader implements CallbackPrecompiledLoader {
    readonly async = true;
    readonly #registerDependencies: (dependencies: RuntimeDependencies) => void;
    readonly #registerMissingAddons: () => void;

    constructor(
        precompiled: PrecompiledTemplates,
        registerDependencies: (dependencies: RuntimeDependencies) => void,
        registerMissingAddons: () => void
    ) {
        super(precompiled);
        this.#registerDependencies = registerDependencies;
        this.#registerMissingAddons = registerMissingAddons;
    }

    getSource(name: string, callback: Parameters<CallbackPrecompiledLoader['getSource']>[1]): void {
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
