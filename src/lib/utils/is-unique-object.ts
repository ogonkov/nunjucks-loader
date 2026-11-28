import type {IndexGetter} from './types';

/**
 * Create a filter callback that compares an item's index with a lookup result.
 *
 * The callback keeps an item only when getIndex(list, item) equals its current
 * index. Supply a lookup that returns the first matching index to keep the
 * first occurrence according to the lookup's equality rule.
 */
export function isUniqueObject<T, L>(getIndex: IndexGetter<T, L>) {
    return function compareIndexes(item: T, index: number, list: L) {
        return getIndex(list, item) === index;
    }
}
