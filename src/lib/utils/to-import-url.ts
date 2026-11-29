import {isAbsolute} from 'node:path';
import {pathToFileURL} from 'node:url';

export function toImportUrl(importPath: string): string {
    return process.platform === 'win32' && isAbsolute(importPath) ?
        pathToFileURL(importPath).href : importPath;
}
