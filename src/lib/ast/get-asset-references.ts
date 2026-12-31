import nunjucks, {type NodeType} from 'nunjucks';

import {StaticExtension} from '../../public/static-extension/StaticExtension.js';

import {getNodesValues} from './get-nodes-values.js';
import {getPathExpression} from './get-path-expression.js';
import {isLiteral} from './is-literal.js';

function isExtension(node: NodeType, ExtensionClass: Function) {
    return 'extName' in node ? (
        node.extName instanceof ExtensionClass ||
        node.extName === ExtensionClass.name
    ) : false;
}

function getNodeValue(node: nunjucks.nodes.CallExtensionAsync) {
    if (!isExtension(node, StaticExtension)) {
        return;
    }

    const [asset] = node.args.children;

    if (isLiteral(asset) && typeof asset.value !== 'string') {
        throw new TypeError('Static asset path literal must be a string');
    }

    return getPathExpression(asset);
}

export function getAssetReferences(nodes: nunjucks.nodes.Root) {
    return getNodesValues(nodes, nunjucks.nodes.CallExtensionAsync, getNodeValue);
}
