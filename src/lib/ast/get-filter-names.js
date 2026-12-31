import nunjucks from 'nunjucks';

export function getFilterNames(nodes) {
    const names = new Set();

    for (const {name} of nodes.findAll(nunjucks.nodes.Filter)) {
        if (typeof name?.value === 'string') {
            names.add(name.value);
        }
    }

    return names;
}
