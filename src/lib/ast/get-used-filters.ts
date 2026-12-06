import type {IndexedAddonPaths} from '../precompile/types.js';

export function getUsedFilters(filterNames: ReadonlySet<string>, filters: IndexedAddonPaths) {
    return [...filterNames].filter(name => filters.ids.includes(name));
}
