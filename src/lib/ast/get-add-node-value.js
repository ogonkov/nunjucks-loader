import nunjucks from 'nunjucks';

import {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {getPathSymbol} from './get-path-symbol.js';
import {isLiteral} from './is-literal.js';


/**
 * Parse `Add` value to expression
 * @example
 *   'foo' + bar + 'qux'
 *
 * @param {nunjucks.nodes.Add} node
 *
 * @returns {ImportWrapper}
 */
export function getAddNodeValue(node) {
    if (!(node instanceof nunjucks.nodes.Add)) {
        throw new TypeError('Wrong node type');
    }

    const stack = [node.left, node.right];
    const value = new ImportWrapper();

    while (stack.length) {
        const node = stack.shift();
        if (node instanceof nunjucks.nodes.Add) {
            stack.unshift(node.left, node.right);
            continue;
        }

        if (isLiteral(node) && typeof node.value === 'string') {
            value.addLiteral(node.value);
            continue;
        }

        const symbol = getPathSymbol(node);
        if (symbol !== undefined) {
            value.addSymbol(symbol);
            continue;
        }

        throw new TypeError('Unsupported node signature');
    }

    return value;
}
