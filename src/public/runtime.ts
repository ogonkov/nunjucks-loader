import nunjucks from 'nunjucks/browser/nunjucks-slim.js';

import {AsyncWebpackPrecompiledLoader, WebpackPrecompiledLoader} from './WebpackPrecompiledLoader.js';
import {ASSETS_KEY} from './static-extension/contants.js';
import type {CompiledTemplate, RenderContext, RuntimeDependencies, RuntimeOptions} from './types.js';


export default function runtime(options: RuntimeOptions, {
    globals = {},
    extensions = {},
    filters = {},
    templates: precompiled = {},
    assets = {}
}: RuntimeDependencies) {
    if (options.jinjaCompat === true) {
        nunjucks.installJinjaCompat();
    }

    const hasDynamicTemplates = Object.values(precompiled).some(({path}) => typeof path !== 'string');
    const loader = hasDynamicTemplates
        ? new AsyncWebpackPrecompiledLoader(precompiled, registerDependencies, () => registerAddons({globals, extensions, filters}))
        : new WebpackPrecompiledLoader(precompiled);
    const env = new nunjucks.Environment(loader, options);

    function registerDependencies(dependencies: RuntimeDependencies) {
        Object.assign(precompiled, dependencies.templates);
        Object.assign(assets, dependencies.assets);
        Object.assign(globals, dependencies.globals);
        Object.assign(extensions, dependencies.extensions);
        Object.assign(filters, dependencies.filters);
        registerAddons(dependencies);
    }

    function registerAddons({globals, extensions, filters}: RuntimeDependencies) {
        for (const globalName in globals) {
            if (!Object.prototype.hasOwnProperty.call(globals, globalName)) {
                continue;
            }

            try {
                env.getGlobal(globalName);
            } catch {
                env.addGlobal(globalName, globals[globalName].module);
            }
        }

        for (const extensionName in extensions) {
            if (!Object.prototype.hasOwnProperty.call(extensions, extensionName)) {
                continue;
            }

            if (!env.hasExtension(extensionName)) {
                env.addExtension(extensionName, extensions[extensionName].module);
            }
        }

        for (const filterName in filters) {
            if (!Object.prototype.hasOwnProperty.call(filters, filterName)) {
                continue;
            }

            try {
                env.getFilter(filterName);
            } catch {
                env.addFilter(
                    filterName,
                    filters[filterName].module,
                    filters[filterName].async === true
                );
            }
        }
    }

    registerAddons({globals, extensions, filters});

    return {
        render(name: string, ctx?: RenderContext) {
            return env.render(name, ctx);
        },

        renderAsync(name: string, ctx?: RenderContext) {
            return new Promise<string | null>(function renderCallback(resolve, reject) {
                env.render(name, ctx, function(error, response) {
                    if (error) {
                        return reject(error);
                    }

                    resolve(response);
                });
            });
        },

        isAsync() {
            return (
                hasDynamicTemplates ||
                options.isAsyncTemplate === true ||
                Object.values(filters).some(({async}) => async === true)
            );
        }
    };
}

export function createTemplate(
    name: string,
    precompiled: CompiledTemplate,
    dependencies: RuntimeDependencies,
    getOptions: () => RuntimeOptions
) {
    function nunjucksTemplate(ctx: RenderContext = {}) {
        const templateContext = {
            [ASSETS_KEY]: dependencies.assets,
            ...ctx
        };
        const nunjucks = runtime(getOptions(), dependencies);

        if (nunjucks.isAsync()) {
            return nunjucks.renderAsync(name, templateContext);
        }

        return nunjucks.render(name, templateContext);
    }

    return Object.assign(nunjucksTemplate, {
        __nunjucks_precompiled_template__: precompiled,
        __nunjucks_module_dependencies__: dependencies
    });
}
