import type {LoaderContext} from 'webpack';

import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';
import {isUniqueTemplate} from '../utils/is-unique-template.js';

import {resolveImport} from './resolve-import.js';
import type {ResolvedImport} from './types.js';


function filterUniqueTemplates(templates: ResolvedImport[]) {
    return templates.filter(isUniqueTemplate);
}

export function getTemplatesImports(loaderContext: LoaderContext<unknown>, references: (ImportWrapper | Error)[], searchPaths: string[]) {
    const templateDeps = references.filter(function(dep): dep is ImportWrapper {
        if (dep instanceof Error) {
            loaderContext.emitWarning(dep);

            return false;
        }

        return true;
    });
    const possiblePaths = getPossiblePaths(templateDeps, searchPaths);
    const resolvedTemplates = possiblePaths.map(candidate => resolveImport(
        candidate,
        path => new Error(`Template "${path}" not found`)
    ));

    return Promise.all(resolvedTemplates).then(filterUniqueTemplates);
}
