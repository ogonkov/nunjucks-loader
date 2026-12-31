import {resolveImports} from './resolve-imports.js';

export function getTemplatesImports(loaderContext, references, searchPaths) {
    return resolveImports(
        references,
        searchPaths,
        path => new Error(`Template "${path}" not found`),
        function(dep) {
            if (dep instanceof Error) {
                loaderContext.emitWarning(dep);

                return false;
            }

            return true;
        }
    );
}
