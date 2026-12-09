import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';
import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';

import type {ResolvedImport, TemplatePaths} from './types.js';

export function resolveImports(
    references: (ImportWrapper | Error)[],
    searchPaths: string[],
    notFound: (path: string, cause: unknown) => Error,
    filterReference: (reference: ImportWrapper | Error) => reference is ImportWrapper =
        (reference): reference is ImportWrapper => !(reference instanceof Error)
): Promise<ResolvedImport[]> {
    const possiblePaths = getPossiblePaths(references.filter(filterReference), searchPaths);

    return Promise.all(possiblePaths.map(async function([path, paths]: TemplatePaths) {
        try {
            const importPath = await getFirstExistedPath(paths);
            return {original: path, resolved: importPath};
        } catch (error) {
            throw notFound(path.toString(false), error);
        }
    })).then(deduplicateImports);
}

function deduplicateImports(imports: ResolvedImport[]): ResolvedImport[] {
    const seen = new Set<string>();
    return imports.filter(({original, resolved}) => {
        const key = JSON.stringify([original.toString(), resolved.toString()]);
        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
}
