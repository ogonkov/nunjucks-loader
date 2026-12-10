import {fileURLToPath} from 'node:url';

import type {LoaderContext} from 'webpack';

import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';


const runtimeFilePath = fileURLToPath(new URL('../../public/runtime.js', import.meta.url));

export function getRuntimeImport(loaderContext: LoaderContext<unknown>, esModule: boolean) {
    const runtimePath = stringifyRequest(loaderContext, `${runtimeFilePath}`);

    return getImportStr(runtimePath, esModule)(['createTemplate', 'mergeDependencies']);
}
