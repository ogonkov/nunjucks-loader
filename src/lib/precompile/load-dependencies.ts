import {getAddonsMeta} from './get-addons-meta.js';
import type {AddonPaths, DependencyOptions} from './types.js';

/**
 * Load filters and extensions modules
 */
export function loadDependencies(extensions: AddonPaths, filters: AddonPaths, options: DependencyOptions) {
    const _extensions = getAddonsMeta(extensions, {
        ...options,
        type: 'extensions',
    });
    const _filters = getAddonsMeta(filters, {
        ...options,
        type: 'filters'
    });

    return {
        extensions: _extensions,
        filters: _filters
    };
}
