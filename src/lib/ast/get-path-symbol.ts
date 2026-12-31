import nunjucks from 'nunjucks';

import {isLiteral} from './is-literal.js';


export function getPathSymbol(node: unknown): string | undefined {
    const properties: string[] = [];
    while (node instanceof nunjucks.nodes.LookupVal) {
        const key = node.val;
        if (isLiteral(key)) {
            const {value} = key;
            if (typeof value === 'string') {
                properties.push(/^[A-Za-z_$][\w$]*$/.test(value)
                    ? `.${value}`
                    : `[${JSON.stringify(value)}]`);
            } else if (typeof value === 'number') {
                properties.push(`[${value}]`);
            } else {
                return;
            }
        } else {
            const property = getPathSymbol(key);
            if (property === undefined) {
                return;
            }
            properties.push(`[${property}]`);
        }
        node = node.target;
    }

    if (node instanceof nunjucks.nodes.Symbol && typeof node.value === 'string') {
        return node.value + properties.reverse().join('');
    }
}
