import type {LoaderContext} from 'webpack';

import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {resolveImports} from './resolve-imports.js';

export function getTemplatesImports(loaderContext: LoaderContext<unknown>, references: (ImportWrapper | Error)[], searchPaths: string[]) {
    return resolveImports(
        references,
        searchPaths,
        path => new Error(`Template "${path}" not found`),
        function(dep): dep is ImportWrapper {
            if (dep instanceof Error) {
                loaderContext.emitWarning(dep);

                return false;
            }

            return true;
        }
    );
}
