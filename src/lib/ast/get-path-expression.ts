import nunjucks from 'nunjucks';

import {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {getAddNodeValue} from './get-add-node-value.js';
import {isLiteral} from './is-literal.js';

export function getPathExpression(node: unknown) {
    if (node instanceof nunjucks.nodes.Add) {
        return getAddNodeValue(node);
    }

    const value = new ImportWrapper();
    if (node instanceof nunjucks.nodes.Symbol) {
        if (typeof node.value !== 'string') {
            return;
        }
        value.addSymbol(node.value);
    }

    if (isLiteral(node)) {
        if (typeof node.value !== 'string') {
            return;
        }
        value.addLiteral(node.value);
    }

    return value;
}
