import type {AddonWrapper} from './AddonWrapper';
import type {LoadedAddon} from './types';

/**
 * Await addon instances and return their wrappers in input order.
 */
export function addonsLoader<T extends AddonWrapper>(list: T[]) {
    return Promise.all(list.map(
        (item) => Promise.resolve(item.instance).then(() => item as LoadedAddon<T>)
    ));
}
