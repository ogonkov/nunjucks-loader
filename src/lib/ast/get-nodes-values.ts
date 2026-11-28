import type nunjucks from 'nunjucks';

/**
 * Map matching nodes in findAll order, discarding all falsy results.
 */
export function getNodesValues<T extends nunjucks.nodes.Node<any, any>, Result>(
    nodes: nunjucks.nodes.Root,
    nodeType: new (...args: any[]) => T,
    getValue: (value: T) => Result
) {
    const nodesOfType = nodes.findAll(nodeType);

    return nodesOfType.map(getValue).filter((value): value is Exclude<Result, undefined> => !!value);
}
