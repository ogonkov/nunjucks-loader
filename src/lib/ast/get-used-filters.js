export function getUsedFilters(filterNames, filters) {
    const filtersByName = new Map(filters.map(filter => [filter.name, filter]));
    return [...filterNames]
        .map(name => filtersByName.get(name))
        .filter(filter => filter !== undefined);
}
