import type {LoaderContext} from 'webpack';

import {ImportSymbol} from '../import-wrapper/ImportSymbol.js';
import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {isSymbol} from '../import-wrapper/is-symbol.js';
import {stringify} from '../import-wrapper/stringify.js';
import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';

import type {DynamicImportOptions} from './types.js';


export function getDynamicImport(loaderContext: LoaderContext<unknown>, assetPath: ImportWrapper, assetImport: ImportWrapper, {
    esModule,
    importVar
}: DynamicImportOptions = {}) {
    const args: string[] = [];
    const isDynamicImport = assetImport.isDynamic();

    let importPath;
    if (isDynamicImport) {
        const generatedImport = assetImport.map((part) => {
            if (!isSymbol(part)) {
                return part;
            }

            const name = `arg${args.length}`;
            args.push(name);
            return new ImportSymbol(name);
        });
        importPath = stringify(loaderContext, generatedImport).toString();
    } else {
        importPath = stringifyRequest(loaderContext, assetImport.toString());
    }

    return  isDynamicImport ?
        `const ${importVar} = function(${args.join()}) {
            return ${getImportStr(importPath, esModule, true)()}
        };` :
        `${getImportStr(importPath, esModule)(importVar)}`;
}
