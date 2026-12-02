import {TEMPLATE_DEPENDENCIES} from '../constants.js';
import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import type {DynamicMetaOptions} from './types.js';



export function getDynamicMeta(assetPath: ImportWrapper, assetImport: ImportWrapper, {
    metaKey,
    importVar,
    depsKey
}: DynamicMetaOptions) {
    const isDynamicImport = assetImport.isDynamic();

    return `${TEMPLATE_DEPENDENCIES}.${metaKey}['${depsKey}'] = {
        path: ${isDynamicImport ?
            assetPath.toRegExp().toString() :
            JSON.stringify(assetPath.toString())
        },
        module: ${importVar}
    };`
}
