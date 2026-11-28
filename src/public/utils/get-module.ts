import type {ModuleValue, ModuleWithDefault} from '../types';

/**
 * Return a truthy default export, otherwise the imported value itself.
 */
export function getModule<T>(importedSymbol: T): ModuleValue<T> {
    return ((importedSymbol as ModuleWithDefault | null | undefined)?.default || importedSymbol) as ModuleValue<T>;
}
