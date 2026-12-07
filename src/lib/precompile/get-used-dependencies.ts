import type {nodes} from 'nunjucks';
import type {LoaderContext} from 'webpack';

import type {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import {getAssets} from '../ast/get-assets.js';
import {getTemplateDependencyMetadata} from '../ast/get-template-dependency-metadata.js';
import {getTemplatesImports} from '../ast/get-templates-imports.js';
import {getUsedExtensions} from '../ast/get-used-extensions.js';
import {getUsedFilters} from '../ast/get-used-filters.js';
import {getUsedGlobals} from '../ast/get-used-globals.js';

import {getAddonsMeta} from './get-addons-meta.js';
import {indexAddonPaths} from './index-addon-paths.js';
import type {UsedDependenciesOptions} from './types.js';

export async function getUsedDependencies(
    loaderContext: LoaderContext<unknown>,
    nodes: nodes.Root,
    extensions: AddonWrapper[],
    filterWrappers: FilterWrapper[],
    loaderOptions: UsedDependenciesOptions
) {
    const {
        searchPaths,
        assetsPaths,
        globals,
        filters,
        esModule
    } = loaderOptions;

    const indexedGlobals = indexAddonPaths(globals);
    const indexedFilters = indexAddonPaths(filters);
    const {
        templateReferences,
        assetReferences,
        globalCallNames,
        filterNames,
        extensionReferences
    } = getTemplateDependencyMetadata(nodes);
    const templatesPromise = getTemplatesImports(loaderContext, templateReferences, searchPaths);
    const assetsPromise = getAssets(assetReferences, assetsPaths);
    const globalWrappers = getAddonsMeta(indexedGlobals.items, {
        es: esModule,
        type: 'globals',
        loaderContext
    });
    const [templates, assets] = await Promise.all([templatesPromise, assetsPromise]);

    const usedGlobalNames = getUsedGlobals(globalCallNames, indexedGlobals);
    const usedFilterNames = getUsedFilters(filterNames, indexedFilters);

    return {
        templates,
        globals: usedGlobalNames
            .map(name => globalWrappers.find(global => global.name === name))
            .filter(global => global !== undefined),
        extensions: getUsedExtensions(extensionReferences, extensions),
        filters: usedFilterNames
            .map(name => filterWrappers.find(filter => filter.name === name))
            .filter(filter => filter !== undefined),
        assets
    };
}
