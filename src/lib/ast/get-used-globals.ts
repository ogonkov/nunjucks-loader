import type {IndexedAddonPaths} from '../precompile/types.js';

export function getUsedGlobals(callNames: string[], globals: IndexedAddonPaths) {
    return [...new Set(callNames)].filter(name => globals.ids.includes(name));
}
