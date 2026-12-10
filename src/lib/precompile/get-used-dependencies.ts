import type {LoaderContext} from 'webpack';

import {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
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
    filters: FilterWrapper[],
    loaderOptions: UsedDependenciesOptions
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
