/**
 * Map matching nodes in findAll order, discarding all falsy results.
 *
 * @template Node
 * @template Result
 * @param {nunjucks.nodes.Root} nodes
 *     Root of the template syntax tree to search.
 * @param {Function} nodeType
 *     Constructor identifying the kind of syntax node to collect.
 * @param {function(Node): Result} getValue
 *     Extract a value from each matching syntax node.
 * @returns {Result[]}
 *     Truthy mapped values, preserving the order of their matching nodes.
 */
export function getNodesValues(nodes, nodeType, getValue) {
    const nodesOfType = nodes.findAll(nodeType);

    return nodesOfType.map(getValue).filter((value) => !!value);
}
