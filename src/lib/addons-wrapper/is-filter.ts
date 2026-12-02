import type {FilterFunction} from './types.js';

export function isFilter(value: unknown): value is FilterFunction {
    return typeof value === 'function';
}
