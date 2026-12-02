import type {ImportLiteral} from './ImportLiteral.js';
import type {ImportSymbol} from './ImportSymbol.js';

export type Predicate = (...args: unknown[]) => boolean;
export type UnknownFunction = (...args: unknown[]) => unknown;

export type ImportLiteralOrSymbol = ImportLiteral | ImportSymbol;

export type MapCallback = (value: ImportLiteralOrSymbol) => unknown;
