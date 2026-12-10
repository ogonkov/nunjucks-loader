import type {LoaderContext} from 'webpack';

import type {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';

import {getAssets} from './get-assets.js';
import {getRuntimeImport} from './get-runtime-import.js';
import {getTemplateDependenciesImport} from './get-template-dependencies-import.js';
import type {TemplateImports, TemplateImportsOptions} from './types.js';

function addonEntry(addon: AddonWrapper, isAsync?: boolean) {
    const key = JSON.stringify(addon.name);
    const asyncField = isAsync === undefined ? '' : `, async: ${isAsync}`;

    return `[${key}]: {module: ${addon.importVar}${asyncField}}`;
}

export async function getTemplateImports(loader: LoaderContext<unknown>, esModule: boolean, {
    assets,
    dependencies,
    extensions,
    filters,
    globals
}: TemplateImportsOptions): Promise<TemplateImports> {
    const declarations = [getRuntimeImport(loader, esModule)];
    const childTemplates: string[] = [];
    const entries: TemplateImports['entries'] = {
        templates: [],
        globals: [],
        extensions: [],
        filters: [],
        assets: []
    };

    for (const dependency of dependencies) {
        const fragment = getTemplateDependenciesImport(loader, esModule, dependency, childTemplates.length);
        declarations.push(fragment.declaration);

        if ('childTemplate' in fragment) {
            childTemplates.push(fragment.childTemplate);
        } else {
            entries.templates.push(fragment.entry);
        }
    }

    for (const global of globals) {
        declarations.push(global.importStatement);
        entries.globals.push(addonEntry(global));
    }

    for (const asset of assets) {
        const {declaration, entry} = getAssets(asset, loader, esModule);
        declarations.push(declaration);
        entries.assets.push(entry);
    }

    for (const extension of extensions) {
        declarations.push(extension.importStatement);
        entries.extensions.push(addonEntry(extension));
    }

    const filterEntries: Promise<string>[] = [];

    for (const filter of filters) {
        declarations.push(filter.importStatement);
        filterEntries.push(Promise.resolve(filter.instance).then(instance =>
            addonEntry(filter, instance.async === true)
        ));
    }

    entries.filters = await Promise.all(filterEntries);

    return {declarations, childTemplates, entries};
}
