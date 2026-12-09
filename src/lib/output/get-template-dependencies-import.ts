import type {LoaderContext} from 'webpack';

import type {ResolvedImport} from '../ast/types.js';
import {IMPORTS_PREFIX, TEMPLATE_DEPENDENCIES} from '../constants.js';
import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';
import {toVar} from '../utils/to-var.js';

import {getDynamicImport} from './get-dynamic-import.js';
import {getDynamicMeta} from './get-dynamic-meta.js';
import type {ChildTable, DependencyEntry} from './types.js';

export function getTemplateDependenciesImport(
    loaderContext: LoaderContext<unknown>,
    esModule: boolean,
    {original: path, resolved: fullPath}: ResolvedImport,
    i: number
): ChildTable | DependencyEntry {
    if (!fullPath.isDynamic()) {
        const request = stringifyRequest(loaderContext, fullPath.toString());
        const importVar = toVar(`${IMPORTS_PREFIX}_dep_${i}`);

        return {
            declaration: getImportStr(request, esModule)(importVar),
            childTable: `${importVar}.${TEMPLATE_DEPENDENCIES}`
        };
    }

    const depsKey = path.getHash();
    const importVar = toVar(`${IMPORTS_PREFIX}_dynamic_dep_${depsKey}`);

    return {
        declaration: getDynamicImport(loaderContext, path, fullPath, {esModule, importVar}),
        entry: getDynamicMeta(path, fullPath, {importVar, depsKey})
    };
}
