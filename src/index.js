import path from 'path';

import {ERROR_MODULE_NOT_FOUND} from './lib/constants.js';
import {doTransform} from './lib/do-transform.js';
import {getLoaderOptions} from './lib/get-loader-options.js';
import {getImportPath} from './lib/utils/get-import-path.js';


export default function nunjucksLoader(source) {
    const callback = this.async();
    const options = getLoaderOptions(this, callback);

    if (options === null) {
        return;
    }

    const searchPaths = Array.isArray(options.searchPaths) ? options.searchPaths : [options.searchPaths];
    const normalizedSearchPaths = searchPaths.map(path.normalize);
    const resourcePathImport = getImportPath(
        this.resourcePath,
        normalizedSearchPaths
    );

    doTransform(source, this, {
        resourcePathImport,
        normalizedSearchPaths,
        options
    }).then(function(result) {
        callback(null, result);
    }, function(error) {
        if (error.code === ERROR_MODULE_NOT_FOUND &&
            error.message.includes("'glob'")) {
            return callback(new Error(
                'Attempt to use dynamic assets ' +
                'without optional "glob" dependency installed'
            ));
        }

        callback(error);
    });
}
