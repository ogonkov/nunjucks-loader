export function getDynamicMeta(assetPath, {
    importVar,
    depsKey
}) {
    const isDynamicImport = assetPath.isDynamic();
    const path = isDynamicImport ? assetPath.toRegExp().toString() : JSON.stringify(assetPath.toString());

    return `${JSON.stringify(depsKey)}: {path: ${path}, module: ${importVar}}`;
}
