import {getUsagesOf} from './get-usages-of.js';
import type {ExtensionAddon, ExtensionReference} from './types.js';

export function getUsedExtensions<T extends ExtensionAddon>(references: readonly ExtensionReference[], instances: T[]) {
    return getUsagesOf(references)(
        instances, (extName) => (({name, instance}) => {
            // Sometime `extName` is instance of custom tag
            return name === extName || instance === extName
        })
    );
}
