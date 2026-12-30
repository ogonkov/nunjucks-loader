import {getFirstExistedPath} from '../utils/get-first-existed-path.js';
import {getPossiblePaths} from '../utils/get-possible-paths.js';
import {isUniqueTemplate} from '../utils/is-unique-template.js';

import {getDependenciesTemplates} from './get-dependencies-templates.js';


/**
 * Find the first existing path
 *
 * @param {string} path
 * @param {ImportWrapper[]} paths
 * @returns {Promise<string[]>}
 */
async function filterPaths([path, paths]) {
    try {
        const importPath = await getFirstExistedPath(paths);
        return [path, importPath];
    } catch {
        throw new Error(`Template "${path.toString(false)}" not found`);
    }
}


function filterUniqueTemplates(templates) {
    return templates.filter(isUniqueTemplate);
}

/**
 * @param {Object} loaderContext
 * @param {nunjucks.nodes.Root} nodes
 * @param {string[]}            searchPaths
 * @param {boolean}             dynamicTemplates
 * @returns {Promise<[string, ImportWrapper][]>}
 */
export function getTemplatesImports(loaderContext, nodes, searchPaths, dynamicTemplates) {
    const templateDeps = getDependenciesTemplates(nodes, dynamicTemplates).filter(function(dep) {
        if (dep instanceof Error) {
            loaderContext.emitWarning(dep);

            return false;
        }

        return true;
    });
    const possiblePaths = getPossiblePaths(templateDeps, searchPaths);
    const resolvedTemplates = possiblePaths.map(filterPaths);

    return Promise.all(resolvedTemplates).then(filterUniqueTemplates);
}
