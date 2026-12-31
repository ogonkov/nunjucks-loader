import {ERROR_MODULE_NOT_FOUND} from '../constants.js';

import {resolveImports} from './resolve-imports.js';

export function getAssets(references, searchAssets) {
    return resolveImports(
        references,
        [].concat(searchAssets),
        (path, cause) => {
            if (cause instanceof Error && cause.code === ERROR_MODULE_NOT_FOUND) {
                return cause;
            }

            return new Error(`Asset "${path}" not found`, {cause});
        }
    );
}
