import type {nodes} from 'nunjucks';
import type {LoaderContext} from 'webpack';

import type {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import {getAssetReferences} from '../ast/get-asset-references.js';
import {getAssets} from '../ast/get-assets.js';
import {getDependenciesTemplates} from '../ast/get-dependencies-templates.js';
import {getExtensionReferences} from '../ast/get-extension-references.js';
import {getFilterNames} from '../ast/get-filter-names.js';
import {getGlobalCallNames} from '../ast/get-global-call-names.js';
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
    const templateReferences = getDependenciesTemplates(nodes);
    const assetReferences = getAssetReferences(nodes);
    const [templates, assets, globalWrappers] = await Promise.all([
        getTemplatesImports(loaderContext, templateReferences, searchPaths),
        getAssets(assetReferences, assetsPaths),
        getAddonsMeta(indexedGlobals.items, {
            es: esModule,
            type: 'globals',
            loaderContext
        })
    ]);

    const usedGlobalNames = getUsedGlobals(getGlobalCallNames(nodes), indexedGlobals);
    const usedFilterNames = getUsedFilters(getFilterNames(nodes), indexedFilters);
    const extensionReferences = getExtensionReferences(nodes);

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
