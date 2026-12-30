import schema from './schema.json';
import {hasOwnProperty} from './utils/has-own-property.js';

/**
 * Validate options and apply missing defaults in place.
 * Report validation errors through callback and return null.
 *
 * @param {Object} loader
 *     Webpack loader context whose getOptions method accepts the loader schema.
 * @param {function(Error): void} callback
 *     Callback that receives an error thrown while obtaining the options.
 * @returns {?Object}
 *     Validated options with defaults for missing keys, or null on failure.
 */
export function getLoaderOptions(loader, callback) {
    let loaderOptions;

    try {
        loaderOptions = loader.getOptions(schema);
    } catch (e) {
        callback(e);

        return null;
    }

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

    return loaderOptions;
}
