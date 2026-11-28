import type {LoaderContext} from 'webpack';


import {getAssets} from './get-assets.js';
import {getExtensions} from './get-extensions.js';
import {getFilters} from './get-filters.js';
import {getGlobals} from './get-globals.js';
import {getRuntimeImport} from './get-runtime-import.js';
import {getTemplateDependenciesImport} from './get-template-dependencies-import.js';
import type {TemplateImportsOptions} from './types.js';

export async function getTemplateImports(loader: LoaderContext<unknown>, esModule: boolean, {
    assets,
    dependencies,
    extensions,
    filters,
    globals
}: TemplateImportsOptions) {
    return `
    ${getRuntimeImport(loader, esModule)}
    ${getTemplateDependenciesImport(loader, esModule, dependencies)}
    ${getGlobals(globals).imports()}
    ${getAssets(assets).imports(loader, esModule)}
    ${getExtensions(extensions).imports()}
    ${await getFilters(filters).imports()}
    `;
}
