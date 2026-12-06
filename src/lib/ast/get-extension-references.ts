import nunjucks from 'nunjucks';

import type {ExtensionReference} from './types.js';

export function getExtensionReferences(nodes: nunjucks.nodes.Root): ExtensionReference[] {
    return nodes.findAll(nunjucks.nodes.CallExtension).map(({extName}) => extName);
}
