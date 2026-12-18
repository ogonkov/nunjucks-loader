/**
 * Create a filter that keeps items whose index matches getIndex(list, item).
 *
 * @template Item
 * @template List
 * @param {function(List, Item): number} getIndex
 *     Find the index that should be retained for an item in the supplied list.
 * @returns {function(Item, number, List): boolean}
 *     Filter callback receiving the current item, its index, and the list.
 */
export function isUniqueObject(getIndex) {
    return function compareIndexes(item, index, list) {
        return getIndex(list, item) === index;
    }
}
