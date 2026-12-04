import {ASSETS_KEY} from '../../public/static-extension/contants.js';
import {TEMPLATE_DEPENDENCIES} from '../constants.js';

import {getModuleOutput} from './get-module-output.js';
import type {LoaderOutputOptions} from './types.js';


export function getLoaderOutput({
    templateImport,
    imports,
    defaultExport,
    precompiled,
    envOptions
}: LoaderOutputOptions) {
    return `
        ${imports}
        ${precompiled}

        function nunjucksTemplate(ctx = {}) {
            const templateContext = {
                ${ASSETS_KEY}: ${TEMPLATE_DEPENDENCIES}.assets,
                ...ctx
            };

            var nunjucks = (${getModuleOutput('runtime')})(
                ${envOptions},
                ${TEMPLATE_DEPENDENCIES}
            );

            if (nunjucks.isAsync()) {
                return nunjucks.renderAsync(
                    ${templateImport},
                    templateContext
                );
            }
        
            return nunjucks.render(
                ${templateImport},
                templateContext
            );
        };

        nunjucksTemplate.__nunjucks_precompiled_template__ = ${TEMPLATE_DEPENDENCIES}.templates[${templateImport}].module;
        nunjucksTemplate.${TEMPLATE_DEPENDENCIES} = ${TEMPLATE_DEPENDENCIES};

        ${defaultExport} nunjucksTemplate;
    `;
}
