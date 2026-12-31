import nunjucks from 'nunjucks';

export function getGlobalCallNames(nodes) {
    const names = new Set();

    for (const {name} of nodes.findAll(nunjucks.nodes.FunCall)) {
        if (name !== null && 'value' in name && typeof name.value === 'string') {
            names.add(name.value);
        }
    }

    return names;
}
