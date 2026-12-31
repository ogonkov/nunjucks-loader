import {IMPORTS_PREFIX} from '../constants.js';
import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';
import {toVar} from '../utils/to-var.js';

import {getDynamicImport} from './get-dynamic-import.js';
import {getDynamicMeta} from './get-dynamic-meta.js';

export function getTemplateDependenciesImport(
    loaderContext,
    esModule,
    {original: path, resolved: fullPath},
    i
) {
    if (!fullPath.isDynamic()) {
        const request = stringifyRequest(loaderContext, fullPath.toString());
        const importVar = toVar(`${IMPORTS_PREFIX}_dep_${i}`);

        return {
            declaration: getImportStr(request, esModule)(importVar),
            childTemplate: importVar
        };
    }

    const depsKey = path.getHash();
    const importVar = toVar(`${IMPORTS_PREFIX}_dynamic_dep_${depsKey}`);

    return {
        declaration: getDynamicImport(loaderContext, fullPath, {esModule, importVar}),
        entry: getDynamicMeta(path, {importVar, depsKey})
    };
}
