import type {IndexedAddonPaths} from '../precompile/types.js';

export function getUsedGlobals(callNames: ReadonlySet<string>, globals: IndexedAddonPaths) {
    return [...callNames].filter(name => globals.ids.includes(name));
}
