import type {nodes} from 'nunjucks';
import type {LoaderContext} from 'webpack';

import {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import {getAssets} from '../ast/get-assets.js';
import {getTemplateDependencyMetadata} from '../ast/get-template-dependency-metadata.js';
import {getTemplatesImports} from '../ast/get-templates-imports.js';
import {getUsedExtensions} from '../ast/get-used-extensions.js';
import {getUsedFilters} from '../ast/get-used-filters.js';
import {getUsedGlobals} from '../ast/get-used-globals.js';

import {indexAddonPaths} from './index-addon-paths.js';
import type {UsedDependenciesOptions} from './types.js';

export async function getUsedDependencies(
    loaderContext: LoaderContext<unknown>,
    nodes: nodes.Root,
    extensions: AddonWrapper[],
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
    const usedGlobalNames = getUsedGlobals(globalCallNames, indexedGlobals);
    const globalWrappers = usedGlobalNames.map(name => new AddonWrapper({
        name,
        importPath: indexedGlobals.items[name],
        es: esModule,
        type: 'globals',
        loaderContext
    }));
    const [templates, assets] = await Promise.all([templatesPromise, assetsPromise]);

    const usedFilterNames = getUsedFilters(filterNames, indexedFilters);
    const filterWrappers = usedFilterNames.map(name => new FilterWrapper({
        name,
        importPath: indexedFilters.items[name],
        es: esModule,
        loaderContext
    }));

    return {
        templates,
        globals: globalWrappers,
        extensions: getUsedExtensions(extensionReferences, extensions),
        filters: filterWrappers,
        assets
    };
}
