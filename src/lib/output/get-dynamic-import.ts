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
    const args = assetImport.toArgs();
    const isDynamicImport = assetImport.isDynamic();

    let importPath;
    if (isDynamicImport) {
        importPath = stringify(loaderContext, assetImport).toString();
    } else {
        importPath = stringifyRequest(loaderContext, assetImport.toString());
    }

    return  isDynamicImport ?
        `const ${importVar} = function(${args.join()}) {
            return ${getImportStr(importPath, esModule, true)()}
        };` :
        `${getImportStr(importPath, esModule)(importVar)}`;
}
