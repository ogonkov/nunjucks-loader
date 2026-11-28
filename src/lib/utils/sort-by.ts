import type {ComparisonFunction} from './types';

/**
 * Compare numeric property values in ascending order.
 */
function numericalComparison(a: number, b: number): number {
    return a - b;
}

/**
 * Create a comparator that orders objects by the selected property.
 *
 * Property values are passed to comparison in the same order as the objects.
 * A null or undefined object supplies undefined as its property value.
 * Without a custom comparison, property values are compared by subtraction.
 */
export function sortBy<K extends PropertyKey>(attribute: K): ComparisonFunction<Record<K, number>>;
export function sortBy<K extends PropertyKey, V>(attribute: K, comparison: ComparisonFunction<V>): ComparisonFunction<Record<K, V>>;
export function sortBy<K extends PropertyKey, V>(attribute: K, comparison?: ComparisonFunction<V>): ComparisonFunction<Record<K, V>> {
    return function compare(a, b) {
        return comparison ? comparison(a?.[attribute], b?.[attribute]) : numericalComparison(a?.[attribute] as number, b?.[attribute] as number);
    };
}
