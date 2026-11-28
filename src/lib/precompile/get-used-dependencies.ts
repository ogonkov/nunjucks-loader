import type {nodes} from 'nunjucks';
import type {LoaderContext} from 'webpack';

import type {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import {getAssets} from '../ast/get-assets.js';
import {getTemplatesImports} from '../ast/get-templates-imports.js';
import {getUsedExtensions} from '../ast/get-used-extensions.js';
import {getUsedFilters} from '../ast/get-used-filters.js';
import {getUsedGlobals} from '../ast/get-used-globals.js';

import {getAddonsMeta} from './get-addons-meta.js';
import type {UsedDependenciesOptions} from './types.js';

export async function getUsedDependencies(
    loaderContext: LoaderContext<unknown>,
    nodes: nodes.Root,
    extensions: AddonWrapper[],
    filters: FilterWrapper[],
    loaderOptions: UsedDependenciesOptions
) {
    const {
        searchPaths,
        assetsPaths,
        globals,
        esModule
    } = loaderOptions;

    const [templates, assets, _globals] = await Promise.all([
        getTemplatesImports(loaderContext, nodes, searchPaths),
        getAssets(nodes, assetsPaths),
        getAddonsMeta(globals, {
            es: esModule,
            type: 'globals',
            loaderContext
        })
    ]);

    return {
        templates,
        globals: getUsedGlobals(nodes, _globals),
        extensions: getUsedExtensions(nodes, extensions),
        filters: getUsedFilters(nodes, filters),
        assets
    };
}
