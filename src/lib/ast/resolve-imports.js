import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';


export function resolveImports(
    references,
    searchPaths,
    notFound,
    filterReference =
        (reference) => !(reference instanceof Error)
) {
    const possiblePaths = getPossiblePaths(references.filter(filterReference), searchPaths);

    return Promise.all(possiblePaths.map(async function([path, paths]) {
        try {
            const importPath = await getFirstExistedPath(paths);
            return {original: path, resolved: importPath};
        } catch (error) {
            throw notFound(path.toString(false), error);
        }
    })).then(deduplicateImports);
}

function deduplicateImports(imports) {
    const seen = new Set();
    return imports.filter(({original}) => {
        const key = original.getHash();
        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
}
