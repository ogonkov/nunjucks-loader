import {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import {getUsedExtensions} from '../ast/get-used-extensions.js';
import {getUsedFilters} from '../ast/get-used-filters.js';
import {getUsedGlobals} from '../ast/get-used-globals.js';

import {indexAddonPaths} from './index-addon-paths.js';

/**
 * @typedef {Object} NunjucksOptions
 * @property {boolean}                 [autoescape=true]
 * @property {boolean}                 [throwOnUndefined=false]
 * @property {boolean}                 [trimBlocks=false]
 * @property {boolean}                 [lstripBlocks=false]
 * @property {Object.<string, string>} [tags]
 * @property {string}                  [templatesPath]
 */

export function getUsedDependencies(
    loaderContext,
    metadata,
    extensions,
    filters,
    loaderOptions
) {
    const {
        globals,
        esModule
    } = loaderOptions;

    const {
        globalCallNames,
        filterNames,
        extensionReferences
    } = metadata;

    const indexedGlobals = indexAddonPaths(globals);
    const usedGlobalNames = getUsedGlobals(globalCallNames, indexedGlobals);
    const globalWrappers = usedGlobalNames.map(name => new AddonWrapper({
        name,
        importPath: indexedGlobals.items[name],
        es: esModule,
        type: 'globals',
        loaderContext
    }));

    return {
        globals: globalWrappers,
        extensions: getUsedExtensions(extensionReferences, extensions),
        filters: getUsedFilters(filterNames, filters)
    };
}
