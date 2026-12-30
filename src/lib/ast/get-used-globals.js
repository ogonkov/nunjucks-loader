import nunjucks from 'nunjucks';

import {getUsagesOf} from './get-usages-of.js';

/**
 * @param {nunjucks.nodes.Root}     nodes
 * @param {Object.<string, string>} globals
 * @returns {string[]}
 */
export function getUsedGlobals(nodes, globals) {
    return getUsagesOf(nunjucks.nodes.FunCall, nodes)(
        globals, ({name: globalName}) => ({name}) => (
            globalName !== null && 'value' in globalName && globalName.value === name
        )
    );
}
