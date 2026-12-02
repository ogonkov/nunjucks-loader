import fs from 'fs';
import {glob} from 'node:fs/promises';
import {promisify} from 'util';

import type {ImportWrapper} from '../import-wrapper/ImportWrapper.js';


const fsAccess = promisify(fs.access);

async function isExists(path: ImportWrapper) {
    if (path.isDynamic()) {
        for await (const file of glob(path.toGlob())) {
            return Boolean(file);
        }

        return false;
    }

    try {
        await fsAccess(path.toString());
        return true;
    } catch {
        return false;
    }
}

export async function getFirstExistedPath(paths: ImportWrapper[]) {
    for (const path of paths) {
        const exist = await isExists(path);
        if (exist) {
            return path;
        }
    }

    throw new Error('Path not found');
}
