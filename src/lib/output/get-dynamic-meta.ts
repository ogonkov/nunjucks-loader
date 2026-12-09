import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import type {DynamicMetaOptions} from './types.js';

export function getDynamicMeta(assetPath: ImportWrapper, assetImport: ImportWrapper, {
    importVar,
    depsKey
}: DynamicMetaOptions) {
    const isDynamicImport = assetImport.isDynamic();
    const path = isDynamicImport ? assetPath.toRegExp().toString() : JSON.stringify(assetPath.toString());

    return `${JSON.stringify(depsKey)}: {path: ${path}, module: ${importVar}}`;
}
