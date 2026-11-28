import type {Extension} from 'nunjucks';

import {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';

import type {AddonMetaOptions, AddonPaths, ExtensionMetaOptions, FilterMetaOptions, GlobalMetaOptions} from './types.js';

export function getAddonsMeta(addons: AddonPaths, options: FilterMetaOptions): FilterWrapper[];
export function getAddonsMeta(addons: AddonPaths, options: ExtensionMetaOptions): AddonWrapper<Extension>[];
export function getAddonsMeta(addons: AddonPaths, options: GlobalMetaOptions): AddonWrapper[];
export function getAddonsMeta(addons: AddonPaths, options: AddonMetaOptions) {
    let Klass: typeof AddonWrapper | typeof FilterWrapper = AddonWrapper;
    if (options.type === 'filters') {
        Klass = FilterWrapper;
    }

    return Object.entries(addons).map(([name, importPath]) => new Klass({
        ...options,
        name,
        importPath
    }));
}
