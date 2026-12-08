import type {LoaderContext} from 'webpack';

import {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import {getUsedExtensions} from '../ast/get-used-extensions.js';
import {getUsedFilters} from '../ast/get-used-filters.js';
import {getUsedGlobals} from '../ast/get-used-globals.js';
import type {TemplateDependencyMetadata} from '../ast/types.js';

import {indexAddonPaths} from './index-addon-paths.js';
import type {UsedDependenciesOptions} from './types.js';

export function getUsedDependencies(
    loaderContext: LoaderContext<unknown>,
    metadata: Pick<TemplateDependencyMetadata, 'globalCallNames' | 'filterNames' | 'extensionReferences'>,
    extensions: AddonWrapper[],
    loaderOptions: UsedDependenciesOptions
) {
    const {
        globals,
        filters,
        esModule
    } = loaderOptions;

    const indexedGlobals = indexAddonPaths(globals);
    const indexedFilters = indexAddonPaths(filters);
    const {
        globalCallNames,
        filterNames,
        extensionReferences
    } = metadata;
    const usedGlobalNames = getUsedGlobals(globalCallNames, indexedGlobals);
    const globalWrappers = usedGlobalNames.map(name => new AddonWrapper({
        name,
        importPath: indexedGlobals.items[name],
        es: esModule,
        type: 'globals',
        loaderContext
    }));

    const usedFilterNames = getUsedFilters(filterNames, indexedFilters);
    const filterWrappers = usedFilterNames.map(name => new FilterWrapper({
        name,
        importPath: indexedFilters.items[name],
        es: esModule,
        loaderContext
    }));

    return {
        globals: globalWrappers,
        extensions: getUsedExtensions(extensionReferences, extensions),
        filters: filterWrappers
    };
}
