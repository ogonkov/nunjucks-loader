import {addonsLoader} from '../addons-wrapper/addons-loader.js';
import {getNodes} from '../ast/get-nodes.js';

/**
 *
 * @param {string} source
 * @param {AddonWrapper[]} extensions
 * @param {NunjucksOptions} options
 * @returns {Promise<nunjucks.nodes.Root>}
 */
export async function getAST(source, extensions, options) {
    const loadedExtensions = await addonsLoader(extensions);

    return getNodes(
        source,
        loadedExtensions.map(({instance}) => instance),
        options
    );
}
