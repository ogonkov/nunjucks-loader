import nunjucks from 'nunjucks';

import {isLiteral} from './is-literal.js';


export function getPathSymbol(node: unknown): string | undefined {
    if (node instanceof nunjucks.nodes.Symbol && typeof node.value === 'string') {
        return node.value;
    }

    if (!(node instanceof nunjucks.nodes.LookupVal) ||
        !isLiteral(node.val) || typeof node.val.value !== 'string') {
        return;
    }

    const target = getPathSymbol(node.target);
    if (target === undefined) {
        return;
    }

    const property = node.val.value;
    if (/^[A-Za-z_$][\w$]*$/.test(property)) {
        return `${target}.${property}`;
    }

    return `${target}[${JSON.stringify(property)}]`;
}
