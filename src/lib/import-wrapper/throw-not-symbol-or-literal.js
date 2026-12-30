import {isSymbolOrLiteral} from './is-symbol-or-literal.js';


/**
 * @param {string} methodName
 * @param {(ImportLiteralOrSymbol | ImportLiteralOrSymbol[])} value
 */
export function throwNotSymbolOrLiteral(methodName, value) {
    if (!isSymbolOrLiteral(value)) {
        throw new TypeError(
            `${methodName}: all parts should be a symbol or literal instances`
        );
    }
}
