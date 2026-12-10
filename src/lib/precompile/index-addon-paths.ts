import type {AddonPaths, IndexedAddonPaths} from './types.js';

export function indexAddonPaths(items: AddonPaths): IndexedAddonPaths {
    return {ids: Object.keys(items), items};
}
