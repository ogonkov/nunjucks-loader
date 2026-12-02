import {ImportSymbol} from './ImportSymbol.js';


export function isSymbol(value: unknown): value is ImportSymbol {
    return value instanceof ImportSymbol;
}
