import {toListItem} from '../utils/to-list-item.js';

import type {NamedAddon, UsageMatcher} from './types.js';

/**
 * Match references to addons in first-use order, keeping one addon per name.
 */
export function getUsagesOf<TReference>(references: readonly TReference[]) {
    function matchAddons<TAddon extends NamedAddon>(list: TAddon[], callback: UsageMatcher<TReference, TAddon>) {
        return (
            references
                .map(toListItem(list, callback))
                .filter((addon): addon is TAddon => Boolean(addon))
                .filter(({name: addonName}, i, list) => (
                    i === list.findIndex(({name}) => addonName === name)
                ))
        );
    }

    return matchAddons;
}
