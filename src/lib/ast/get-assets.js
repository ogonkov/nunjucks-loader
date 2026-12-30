import nunjucks from 'nunjucks';

import {StaticExtension} from '../../public/static-extension/StaticExtension.js';
import {ERROR_MODULE_NOT_FOUND} from '../constants.js';
import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';
import {isUniqueAsset} from '../utils/is-unique-asset.js';

import {getNodesValues} from './get-nodes-values.js';
import {getPathExpression} from './get-path-expression.js';

/**
 * @param {nunjucks.nodes.Node} node
 * @param {Function}            ExtensionClass
 * @return {boolean}
 */
function isExtension(node, ExtensionClass) {
    return 'extName' in node ? (
        node.extName instanceof ExtensionClass ||
        node.extName === ExtensionClass.name
    ) : false;
}

function getNodeValue(node) {
    if (!isExtension(node, StaticExtension)) {
        return;
    }

    const [asset] = node.args.children;

    return getPathExpression(asset);
}

function isModuleNotFoundError(error) {
    return error instanceof Error && 'code' in error && error.code === ERROR_MODULE_NOT_FOUND;
}

async function filterPaths([path, paths]) {
    try {
        const importPath = await getFirstExistedPath(paths);
        return [path, importPath];
    } catch (error) {
        if (!isModuleNotFoundError(error)) {
            throw new Error(`Asset "${path.toString(false)}" not found`, {cause: error});
        }

        throw error;
    }
}

/**
 * @param {nunjucks.nodes.Root} nodes
 * @param {string|string[]}     searchAssets
 * @returns {Promise<[ImportWrapper, ImportWrapper][]>}
 */
export function getAssets(nodes, searchAssets) {
    const assets = getNodesValues(
        nodes,
        nunjucks.nodes.CallExtensionAsync,
        getNodeValue
    ).filter(isUniqueAsset);
    const possiblePaths = getPossiblePaths(assets, [].concat(searchAssets));
    const resolvedAssets = possiblePaths.map(filterPaths);

    return Promise.all(resolvedAssets);
}
