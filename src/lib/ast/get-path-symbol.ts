import nunjucks from 'nunjucks';

import {isLiteral} from './is-literal.js';


export function getPathSymbol(node: unknown): string | undefined {
    const properties: string[] = [];
    while (node instanceof nunjucks.nodes.LookupVal) {
        if (!isLiteral(node.val) || typeof node.val.value !== 'string') {
            return;
        }

        const property = node.val.value;
        properties.push(/^[A-Za-z_$][\w$]*$/.test(property)
            ? `.${property}`
            : `[${JSON.stringify(property)}]`);
        node = node.target;
    }

    if (node instanceof nunjucks.nodes.Symbol && typeof node.value === 'string') {
        return node.value + properties.reverse().join('');
    }
}
