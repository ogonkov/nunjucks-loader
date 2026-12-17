import {isNotSymbolOrLiteral} from './is-not-symbol-or-literal';

export function isSymbolOrLiteral(value) {
    const assertedValue = [].concat(value);
    return !assertedValue.some(isNotSymbolOrLiteral);
}
