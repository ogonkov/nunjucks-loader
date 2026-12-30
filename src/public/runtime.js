import nunjucks from 'nunjucks/browser/nunjucks-slim.js';

import {AsyncWebpackPrecompiledLoader, WebpackPrecompiledLoader} from './WebpackPrecompiledLoader.js';


export default function runtime(options, {
    globals = {},
    extensions = {},
    filters = {},
    templates: precompiled = {},
    assets = {}
}) {
    if (options.jinjaCompat === true) {
        nunjucks.installJinjaCompat();
    }

    const checkAddons = options.checkAddons !== false;
    const hasDynamicTemplates = options.dynamicTemplates === true &&
        Object.values(precompiled).some(({path}) => typeof path !== 'string');
    const loader = hasDynamicTemplates
        ? new AsyncWebpackPrecompiledLoader(precompiled, registerDependencies, () => registerAddons({globals, extensions, filters}))
        : new WebpackPrecompiledLoader(precompiled);
    const env = new nunjucks.Environment(loader, options);

    function registerDependencies(dependencies) {
        Object.assign(precompiled, dependencies.templates);
        Object.assign(assets, dependencies.assets);
        Object.assign(globals, dependencies.globals);
        Object.assign(extensions, dependencies.extensions);
        Object.assign(filters, dependencies.filters);
        registerAddons(dependencies);
    }

    function registerAddons({globals, extensions, filters}) {
        for (const globalName in globals) {
            if (!Object.prototype.hasOwnProperty.call(globals, globalName)) {
                continue;
            }

            if (checkAddons) {
                try {
                    env.getGlobal(globalName);
                    continue;
                } catch {
                    // Register globals that the environment does not have yet.
                }
            }

            env.addGlobal(globalName, globals[globalName].module);
        }

        for (const extensionName in extensions) {
            if (!Object.prototype.hasOwnProperty.call(extensions, extensionName)) {
                continue;
            }

            if (!checkAddons || !env.hasExtension(extensionName)) {
                env.addExtension(extensionName, extensions[extensionName].module);
            }
        }

        for (const filterName in filters) {
            if (!Object.prototype.hasOwnProperty.call(filters, filterName)) {
                continue;
            }

            if (checkAddons) {
                try {
                    env.getFilter(filterName);
                    continue;
                } catch {
                    // Register filters that the environment does not have yet.
                }
            }

            env.addFilter(
                filterName,
                filters[filterName].module,
                filters[filterName].async === true
            );
        }
    }

    registerAddons({globals, extensions, filters});

    return {
        render(name, ctx) {
            return env.render(name, ctx);
        },

        renderAsync(name, ctx) {
            return new Promise(function renderCallback(resolve, reject) {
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
