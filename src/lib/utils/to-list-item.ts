import type {UsageMatcher} from '../ast/types.js';

import type {ItemFinder} from './types.js';

export function toListItem<T, U>(
    list: readonly T[],
    callback: UsageMatcher<U, T>,
): ItemFinder<T, U> {
    return function findItem(item: U): T | undefined {
        return list.find(callback(item));
    };
}
