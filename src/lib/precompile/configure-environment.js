import nunjucks from 'nunjucks';

import {addonsLoader} from '../addons-wrapper/addons-loader.js';


/**
 * @param {Object}   options
 * @param {string[]} options.searchPaths
 * @param {Object}   options.options
 * @param {Array}    options.extensions
 * @param {Array}    options.filters
 * @returns {nunjucks.Environment}
 */
export async function configureEnvironment({
    searchPaths,
    options,
    extensions = [],
    filters = []
} = {}) {
    const env = nunjucks.configure(searchPaths, options);

    const [loadedExtensions, loadedFilters] = await Promise.all([
        addonsLoader(extensions),
        addonsLoader(filters)
    ]);
    loadedExtensions.forEach(function({name, instance}) {
        env.addExtension(name, instance);
    });

    loadedFilters.forEach(function({name, instance}) {
        env.addFilter(name, instance, instance.async === true);
    });

    return env;
}
