import {fileURLToPath} from 'node:url';

import type {LoaderContext} from 'webpack';

import {getAssets} from './ast/get-assets.js';
import {getTemplateDependencyMetadata} from './ast/get-template-dependency-metadata.js';
import {getTemplatesImports} from './ast/get-templates-imports.js';
import {hasAsyncTags} from './ast/has-async-tags.js';
import {getLoaderOutput} from './output/get-loader-output.js';
import {getTemplateImports} from './output/get-template-imports.js';
import {configureEnvironment} from './precompile/configure-environment.js';
import {getAddonsMeta} from './precompile/get-addons-meta.js';
import {getAST} from './precompile/get-ast.js';
import {getUsedDependencies} from './precompile/get-used-dependencies.js';
import {precompileToLocalVar} from './precompile/precompile-to-local-var.js';
import type {TransformOptions} from './types.js';


const staticExtensionPath = fileURLToPath(new URL('../public/static-extension/get-static-extension.js', import.meta.url));

export async function doTransform(source: string, loaderContext: LoaderContext<unknown>, {
    resourcePathImport,
    options,
    normalizedSearchPaths
}: TransformOptions) {
    const nunjucksOptions = {
        // https://mozilla.github.io/nunjucks/api.html#configure
        autoescape: options.autoescape,
        throwOnUndefined: options.throwOnUndefined,
        trimBlocks: options.trimBlocks,
        lstripBlocks: options.lstripBlocks,
        tags: options.tags,
        dev: options.dev ?? loaderContext.mode === 'development'
    };

    const extensionsInstances = getAddonsMeta(
        {
            StaticExtension: staticExtensionPath,
            ...options.extensions
        },
        {
            loaderContext,
            es: options.esModule,
            type: 'extensions'
        }
    );
    const filtersInstances = getAddonsMeta(options.filters, {
        loaderContext,
        es: options.esModule,
        type: 'filters'
    });
    const nodes = await getAST(source, extensionsInstances, nunjucksOptions);
    const metadata = getTemplateDependencyMetadata(nodes);
    const [dependencies, assets] = await Promise.all([
        getTemplatesImports(loaderContext, metadata.templateReferences, normalizedSearchPaths),
        getAssets(metadata.assetReferences, options.assetsPaths)
    ]);
    const {
        globals,
        extensions,
        filters
    } = getUsedDependencies(
        loaderContext,
        metadata,
        extensionsInstances,
        filtersInstances,
        options
    );

    const envOptions = JSON.stringify({
        ...nunjucksOptions,
        // Loader specific options
        jinjaCompat: options.jinjaCompat,
        isAsyncTemplate: hasAsyncTags(nodes)
    });

    const outputImports = await getTemplateImports(loaderContext, options.esModule, {
        assets,
        dependencies,
        extensions,
        filters,
        globals
    });

    const env = await configureEnvironment({
        searchPaths: normalizedSearchPaths,
        options: nunjucksOptions,
        extensions: extensionsInstances,
        filters: filtersInstances
    });
    const outputPrecompiled = precompileToLocalVar(source, resourcePathImport, env);

    const outputExport = options.esModule ?
        'export default' :
        'exports = module.exports =';

    return getLoaderOutput({
        templateImport: JSON.stringify(resourcePathImport),
        imports: outputImports,
        precompiled: outputPrecompiled,
        envOptions,
        defaultExport: outputExport
    });
}
