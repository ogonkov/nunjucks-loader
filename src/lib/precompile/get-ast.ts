import type {TokenizerOptions} from 'nunjucks';

import {addonsLoader} from '../addons-wrapper/addons-loader.js';
import {getNodes} from '../ast/get-nodes.js';

import type {ASTExtensions} from './types.js';

export async function getAST(source: string, extensions: ASTExtensions, options?: TokenizerOptions) {
    const loadedExtensions = await addonsLoader(extensions);

    return getNodes(
        source,
        loadedExtensions.map(({instance}) => instance),
        options
    );
}
