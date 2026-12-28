import nunjucks from 'nunjucks';

import {getPathExpression} from './get-path-expression';


/**
 * @param {nunjucks.nodes.Root} nodes
 * @returns {(ImportWrapper | Error)[]}
 */
export function getDependenciesTemplates(nodes) {
    const extendsNodes = nodes.findAll(nunjucks.nodes.Extends);
    const includeNodes = nodes.findAll(nunjucks.nodes.Include);
    const importNodes = nodes.findAll(nunjucks.nodes.Import);
    const fromImportNodes = nodes.findAll(nunjucks.nodes.FromImport);

    return [
        ...extendsNodes,
        ...includeNodes,
        ...importNodes,
        ...fromImportNodes
    ].map((node) => {
        const template = node.template;
        if (template === null) {
            throw new TypeError('Template node has no template expression');
        }
        const templateImport = getPathExpression(template);
        return templateImport?.importValue.length
            ? templateImport
            : new Error('Unsupported template path expression');
    });
}
