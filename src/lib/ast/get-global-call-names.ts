import nunjucks from 'nunjucks';

export function getGlobalCallNames(nodes: nunjucks.nodes.Root): Set<string> {
    const names = new Set<string>();

    for (const {name} of nodes.findAll(nunjucks.nodes.FunCall)) {
        if (name !== null && 'value' in name && typeof name.value === 'string') {
            names.add(name.value);
        }
    }

    return names;
}
