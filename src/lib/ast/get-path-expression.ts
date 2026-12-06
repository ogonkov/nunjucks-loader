import nunjucks from 'nunjucks';

import {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {getAddNodeValue} from './get-add-node-value.js';
import {getPathSymbol} from './get-path-symbol.js';
import {isLiteral} from './is-literal.js';

export function getPathExpression(node: unknown) {
    if (node instanceof nunjucks.nodes.Add) {
        return getAddNodeValue(node);
    }

    const value = new ImportWrapper();
    if (node instanceof nunjucks.nodes.Symbol || node instanceof nunjucks.nodes.LookupVal) {
        const symbol = getPathSymbol(node);
        if (symbol === undefined) {
            return;
        }
        value.addSymbol(symbol);
    }

    if (isLiteral(node)) {
        if (typeof node.value !== 'string') {
            return;
        }
        value.addLiteral(node.value);
    }

    return value;
}
