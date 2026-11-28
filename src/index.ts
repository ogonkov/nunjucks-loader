import path from 'path';

import type {LoaderContext} from 'webpack';

import {doTransform} from './lib/do-transform.js';
import {getLoaderOptions} from './lib/get-loader-options.js';
import type {NullableLoaderOptions} from './lib/types.js';
import {getImportPath} from './lib/utils/get-import-path.js';


export default function nunjucksLoader(this: LoaderContext<NullableLoaderOptions>, source: string) {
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
    }, function(error: Error) {
        callback(error);
    });
}
