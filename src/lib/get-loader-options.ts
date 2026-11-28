import type {LoaderContext} from 'webpack';

import {normalizeLoaderOptions} from './normalize-loader-options.js';
import schema from './schema.js';
import type {LoaderCallback, NullableLoaderOptions, ResolvedLoaderOptions} from './types.js';
import {hasOwnProperty} from './utils/has-own-property.js';

/**
 * Validate options, remove nulls, and apply missing defaults in place.
 * Report validation errors through callback and return null.
 */
export function getLoaderOptions(loader: LoaderContext<NullableLoaderOptions>, callback: LoaderCallback) {
    let loaderOptions: NullableLoaderOptions;

    try {
        loaderOptions = loader.getOptions(schema);
    } catch (e) {
        callback(e as Error);

        return null;
    }

    normalizeLoaderOptions(loaderOptions);

    for (const key in schema.properties) {
        if (!hasOwnProperty(schema.properties, key) ||
            key in loaderOptions) {
            continue;
        }

        const schemaProp = schema.properties[key];
        if (!('default' in schemaProp)) {
            continue;
        }

        Object.assign(loaderOptions, {[key]: schemaProp['default']});
    }

    return loaderOptions as ResolvedLoaderOptions;
}
