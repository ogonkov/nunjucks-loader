import {getUsagesOf} from './get-usages-of.js';
import type {ExtensionAddon, ExtensionReference} from './types.js';

export function getUsedExtensions<T extends ExtensionAddon>(references: readonly ExtensionReference[], instances: T[]) {
    return getUsagesOf(references)(
        instances, reference => ({name, instance}) => name === reference || instance === reference
    );
}
