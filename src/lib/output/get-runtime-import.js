import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';


const runtimeFilePath = require.resolve('../../public/runtime');

export function getRuntimeImport(loaderContext, esModule) {
    const runtimePath = stringifyRequest(loaderContext, `${runtimeFilePath}`);

    return `${getImportStr(runtimePath, esModule)('runtime')}`
}
