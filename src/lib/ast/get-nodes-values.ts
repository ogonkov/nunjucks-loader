import type nunjucks from 'nunjucks';

/**
 * Find nodes of the requested type and extract a value from each matching node.
 *
 * Mapping follows the order returned by findAll. All falsy mapped values are
 * discarded, including false, zero, empty strings, null, undefined, and NaN.
 */
export function getNodesValues<T extends nunjucks.nodes.Node<any, any>, Result>(
    nodes: nunjucks.nodes.Root,
    nodeType: new (...args: any[]) => T,
    getValue: (value: T) => Result
) {
    const nodesOfType = nodes.findAll(nodeType);

    return nodesOfType.map(getValue).filter((value): value is Exclude<Result, undefined> => !!value);
}
