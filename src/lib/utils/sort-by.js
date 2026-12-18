/**
 * Compare numeric property values in ascending order.
 *
 * @param {number} a
 *     First value to compare.
 * @param {number} b
 *     Second value to compare.
 * @returns {number}
 *     Their difference: negative when a is smaller, positive when larger.
 */
function numericalComparison(a, b) {
    return a - b;
}

/**
 * Compare objects by a property, using numeric order by default.
 * Null or undefined objects supply undefined to the comparison.
 *
 * @param {string} attribute
 *     Name of the property whose values determine the ordering.
 * @param {function(*, *): number} [comparison]
 *     Compare the two property values; defaults to ascending numeric order.
 * @returns {function(*, *): number}
 *     Comparator suitable for Array.prototype.sort.
 */
export function sortBy(attribute, comparison) {
    return function compare(a, b) {
        return comparison ? comparison(a?.[attribute], b?.[attribute]) : numericalComparison(a?.[attribute], b?.[attribute]);
    };
}
