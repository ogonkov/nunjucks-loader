import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';

export function getUsedFilters(filterNames: ReadonlySet<string>, filters: FilterWrapper[]) {
    const filtersByName = new Map(filters.map(filter => [filter.name, filter]));
    return [...filterNames]
        .map(name => filtersByName.get(name))
        .filter(filter => filter !== undefined);
}
