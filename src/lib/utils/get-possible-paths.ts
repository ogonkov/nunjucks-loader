import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {resolveSearchPaths} from './resolve-search-paths.js';

export function getPossiblePaths(paths: ImportWrapper[], searchPaths: string[]) {
    return paths.map(function(possiblePath): [ImportWrapper, ImportWrapper[]] {
        return [
            possiblePath,
            resolveSearchPaths(possiblePath, searchPaths)
        ];
    });
}
