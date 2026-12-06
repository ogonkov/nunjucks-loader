import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';
import {isUniqueAsset} from '../utils/is-unique-asset.js';

async function filterPaths([path, paths]: [ImportWrapper, ImportWrapper[]]): Promise<[ImportWrapper, ImportWrapper]> {
    try {
        const importPath = await getFirstExistedPath(paths);
        return [path, importPath];
    } catch (error) {
        throw new Error(`Asset "${path.toString(false)}" not found`, {cause: error});
    }
}

export function getAssets(references: ImportWrapper[], searchAssets: string | string[]) {
    const assets = references.filter(isUniqueAsset);
    const possiblePaths = getPossiblePaths(assets, ([] as string[]).concat(searchAssets));
    const resolvedAssets = possiblePaths.map(filterPaths);

    return Promise.all(resolvedAssets);
}
