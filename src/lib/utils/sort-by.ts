import type {ComparisonFunction} from './types.js';

function numericalComparison(a: number, b: number): number {
    return a - b;
}

/**
 * Compare objects by a property, using numeric order by default.
 * Null or undefined objects supply undefined to the comparison.
 */
export function sortBy<K extends PropertyKey>(attribute: K): ComparisonFunction<Record<K, number>>;
export function sortBy<K extends PropertyKey, V>(attribute: K, comparison: ComparisonFunction<V>): ComparisonFunction<Record<K, V>>;
export function sortBy<K extends PropertyKey, V>(attribute: K, comparison?: ComparisonFunction<V>): ComparisonFunction<Record<K, V>> {
    return function compare(a, b) {
        return comparison ? comparison(a?.[attribute], b?.[attribute]) : numericalComparison(a?.[attribute] as number, b?.[attribute] as number);
    };
}
