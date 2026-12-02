import type {IndexGetter} from './types.js';

/**
 * Create a filter that keeps items whose index matches getIndex(list, item).
 */
export function isUniqueObject<T, L>(getIndex: IndexGetter<T, L>) {
    return function compareIndexes(item: T, index: number, list: L) {
        return getIndex(list, item) === index;
    }
}
