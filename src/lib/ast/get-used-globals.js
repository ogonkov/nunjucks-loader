export function getUsedGlobals(callNames, globals) {
    return [...callNames].filter(name => globals.ids.includes(name));
}
