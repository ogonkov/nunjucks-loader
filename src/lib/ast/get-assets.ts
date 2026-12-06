import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';
import {isUniqueAsset} from '../utils/is-unique-asset.js';

import {resolveImport} from './resolve-import.js';

export function getAssets(references: ImportWrapper[], searchAssets: string | string[]) {
    const assets = references.filter(isUniqueAsset);
    const possiblePaths = getPossiblePaths(assets, ([] as string[]).concat(searchAssets));
    const resolvedAssets = possiblePaths.map(candidate => resolveImport(
        candidate,
        (path, cause) => new Error(`Asset "${path}" not found`, {cause})
    ));

    return Promise.all(resolvedAssets);
}
