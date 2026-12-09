import type {LoaderContext} from 'webpack';

import type {ResolvedImport} from '../ast/types.js';
import {IMPORTS_PREFIX} from '../constants.js';
import {getStringBase64Hash} from '../utils/get-string-base64-hash.js';
import {toVar} from '../utils/to-var.js';

import {getDynamicImport} from './get-dynamic-import.js';
import {getDynamicMeta} from './get-dynamic-meta.js';
import type {DependencyEntry} from './types.js';

export function getAssets(
    {original: assetPath, resolved: assetImport}: ResolvedImport,
    loaderContext: LoaderContext<unknown>,
    esModule: boolean
): DependencyEntry {
    const key = assetPath.isDynamic()
        ? assetPath.toRegExp().toString()
        : assetPath.toString();
    const depsKey = getStringBase64Hash(key);
    const importVar = toVar(`${IMPORTS_PREFIX}_asset_${depsKey}`);

    return {
        declaration: getDynamicImport(loaderContext, assetPath, assetImport, {esModule, importVar}),
        entry: getDynamicMeta(assetPath, assetImport, {importVar, depsKey})
    };
}
