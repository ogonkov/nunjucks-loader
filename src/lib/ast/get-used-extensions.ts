import type {ExtensionAddon, ExtensionReference} from './types.js';

/**
 * Match extension references in first-use order, keeping one addon per name.
 */
export function getUsedExtensions<T extends ExtensionAddon>(references: readonly ExtensionReference[], instances: T[]) {
    return (
        references
            .map(extName => instances.find(({name, instance}) => {
                // Sometimes `extName` is an instance of a custom tag.
                return name === extName || instance === extName;
            }))
            .filter((addon): addon is T => Boolean(addon))
            .filter(({name: addonName}, i, list) => (
                i === list.findIndex(({name}) => addonName === name)
            ))
    );
}
