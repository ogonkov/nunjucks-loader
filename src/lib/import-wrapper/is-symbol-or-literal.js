import {isNotSymbolOrLiteral} from './is-not-symbol-or-literal.js';

export function isSymbolOrLiteral(value) {
    const assertedValue = [].concat(value);
    return !assertedValue.some(isNotSymbolOrLiteral);
}
