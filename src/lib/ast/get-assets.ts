import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {resolveImports} from './resolve-import.js';

export function getAssets(references: ImportWrapper[], searchAssets: string | string[]) {
    return resolveImports(
        references,
        ([] as string[]).concat(searchAssets),
        (path, cause) => new Error(`Asset "${path}" not found`, {cause})
    );
}
