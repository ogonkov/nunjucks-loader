import nunjucks from 'nunjucks';

import {StaticExtension} from '../../public/static-extension/StaticExtension.js';

import {getNodesValues} from './get-nodes-values.js';
import {getPathExpression} from './get-path-expression.js';

/**
 * @param {nunjucks.nodes.Node} node
 * @param {Function}            ExtensionClass
 * @return {boolean}
 */
function isExtension(node, ExtensionClass) {
    return 'extName' in node ? (
        node.extName instanceof ExtensionClass ||
        node.extName === ExtensionClass.name
    ) : false;
}

function getNodeValue(node) {
    if (!isExtension(node, StaticExtension)) {
        return;
    }

    const [asset] = node.args.children;

    return getPathExpression(asset);
}

export function getAssetReferences(nodes) {
    return getNodesValues(nodes, nunjucks.nodes.CallExtensionAsync, getNodeValue);
}
