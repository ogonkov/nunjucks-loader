import {ImportLiteral} from './ImportLiteral.js';
import {isSymbol} from './is-symbol.js';
import type {Predicate, UnknownFunction} from './types.js';


function and(...fns: Predicate[]): Predicate {
    return function(...args) {
        return fns.every(fn => fn(...args));
    }
}

function not(fn: UnknownFunction): Predicate {
    return function isNot(...args) {
        return !(fn(...args));
    }
}

function isLiteral(value: unknown): value is ImportLiteral {
    return value instanceof ImportLiteral;
}

export const isNotSymbolOrLiteral = and(not(isLiteral), not(isSymbol));
