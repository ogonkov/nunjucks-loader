import {getFirstExistedPath} from '../utils/get-first-existed-path.js';

import type {ResolvedImport, TemplatePaths} from './types.js';

export async function resolveImport(
    [path, paths]: TemplatePaths,
    notFound: (path: string, cause: unknown) => Error
): Promise<ResolvedImport> {
    try {
        const importPath = await getFirstExistedPath(paths);
        return {original: path, resolved: importPath};
    } catch (error) {
        throw notFound(path.toString(false), error);
    }
}
