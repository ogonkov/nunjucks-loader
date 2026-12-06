import nunjucks from 'nunjucks';

export function getFilterNames(nodes: nunjucks.nodes.Root): Set<string> {
    const names = new Set<string>();

    for (const {name} of nodes.findAll(nunjucks.nodes.Filter)) {
        if (typeof name?.value === 'string') {
            names.add(name.value);
        }
    }

    return names;
}
