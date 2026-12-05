import type {LoaderContext} from 'webpack';

import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {stringify} from '../import-wrapper/stringify.js';
import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';

import type {DynamicImportOptions} from './types.js';


export function getDynamicImport(loaderContext: LoaderContext<unknown>, assetPath: ImportWrapper, assetImport: ImportWrapper, {
    esModule,
    importVar
}: DynamicImportOptions = {}) {
    if (!assetImport.isDynamic()) {
        const importPath = stringifyRequest(loaderContext, assetImport.toString());
        return getImportStr(importPath, esModule)(importVar);
    }

    const generatedImport = assetImport.withPositionalSymbols();
    const args = generatedImport.toArgs();
    const importPath = stringify(loaderContext, generatedImport).toString();

    return `const ${importVar} = function(${args.join()}) {
            return ${getImportStr(importPath, esModule, true)()}
        };`;
}
