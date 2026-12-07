import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';

import type {ResolvedImport, TemplatePaths} from './types.js';

export function resolveImports(
    references: ImportWrapper[],
    searchPaths: string[],
    notFound: (path: string, cause: unknown) => Error
): Promise<ResolvedImport[]> {
    const seen = new Set<string>();
    const uniqueReferences = references.filter(function(reference) {
        const key = reference.toString();
        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
    const possiblePaths = getPossiblePaths(uniqueReferences, searchPaths);

    return Promise.all(possiblePaths.map(async function([path, paths]: TemplatePaths) {
        try {
            const importPath = await getFirstExistedPath(paths);
            return {original: path, resolved: importPath};
        } catch (error) {
            throw notFound(path.toString(false), error);
        }
    }));
}
