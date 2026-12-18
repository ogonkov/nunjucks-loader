/**
 * Return a truthy default export, otherwise the imported value itself.
 *
 * @template Module
 * @param {Module} importedSymbol
 *     Imported module namespace or directly exported value.
 * @returns {*}
 *     The default export when truthy, otherwise the original imported value.
 */
export function getModule(importedSymbol) {
    return importedSymbol?.default || importedSymbol;
}
