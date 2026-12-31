import nunjucks from 'nunjucks';

import {getPathExpression} from './get-path-expression.js';
import {isLiteral} from './is-literal.js';


export function getDependenciesTemplates(nodes: nunjucks.nodes.Root) {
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
        const templateImport = isLiteral(template) && typeof template.value !== 'string'
            ? undefined
            : getPathExpression(template);
        return templateImport?.importValue.length
            ? templateImport
            : new Error('Unsupported template path expression');
    });
}
