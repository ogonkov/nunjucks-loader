import {IMPORTS_PREFIX} from '../constants.js';
import {toVar} from '../utils/to-var.js';

import {getDynamicImport} from './get-dynamic-import.js';
import {getDynamicMeta} from './get-dynamic-meta.js';

export function getAssets(
    {original: assetPath, resolved: assetImport},
    loaderContext,
    esModule
) {
    const depsKey = assetPath.getHash();
    const importVar = toVar(`${IMPORTS_PREFIX}_asset_${depsKey}`);

    return {
        declaration: getDynamicImport(loaderContext, assetImport, {esModule, importVar}),
        entry: getDynamicMeta(assetPath, {importVar, depsKey})
    };
}
