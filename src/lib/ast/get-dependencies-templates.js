import nunjucks from 'nunjucks';

import {ImportWrapper} from '../import-wrapper/ImportWrapper';

import {getAddNodeValue} from './get-add-node-value';
import {getPathExpression} from './get-path-expression';


/**
 * @param {nunjucks.nodes.Root} nodes
 * @param {boolean} dynamicTemplates
 * @returns {(ImportWrapper | Error)[]}
 */
export function getDependenciesTemplates(nodes, dynamicTemplates) {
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

        if (dynamicTemplates) {
            const templateImport = getPathExpression(template);
            return templateImport?.importValue.length
                ? templateImport
                : new Error('Unsupported template path expression');
        }

        if (!('value' in template) || typeof template.value !== 'string') {
            const templateImport = getAddNodeValue(template);

            return new Error(
                'Dynamic template expressions are disabled. Set features.dynamicTemplates to true to enable them. ' +
                `Skipping ${templateImport.toString()}.`
            );
        }

        return new ImportWrapper().addLiteral(template.value);
    });
}
