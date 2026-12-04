import type {PrecompiledTemplate} from 'nunjucks';

import {TEMPLATE_DEPENDENCIES} from '../constants.js';


export function localVarWrapper(templates: PrecompiledTemplate[]) {
    let out = '';

    for (let i = 0; i < templates.length; i++) {
        const {name, template} = templates[i];

        out += `
            ${TEMPLATE_DEPENDENCIES}.templates[${JSON.stringify(name)}] = {
                path: ${JSON.stringify(name)},
                module: (function() {
                    ${template}
                })()
            };
        `;
    }

    return out;
}
