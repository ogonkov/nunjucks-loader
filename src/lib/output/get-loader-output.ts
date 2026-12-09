import {TEMPLATE_DEPENDENCIES} from '../constants.js';

import type {LoaderOutputOptions} from './types.js';


export function getLoaderOutput({
    templateImport,
    imports,
    defaultExport,
    precompiled,
    envOptions
}: LoaderOutputOptions) {
    const {declarations, childTables, entries} = imports;
    const buckets = Object.entries(entries).map(([key, localEntries]) => {
        const childEntries = childTables.map(table => `...${table}.${key}`);

        return `${key}: {${[...childEntries, ...localEntries].join(',\n            ')}}`;
    });

    return `
        ${declarations.join('\n        ')}
        const ${TEMPLATE_DEPENDENCIES} = {
            ${buckets.join(',\n            ')}
        };
        ${precompiled}

        ${defaultExport} createTemplate(
            ${templateImport},
            ${TEMPLATE_DEPENDENCIES}.templates[${templateImport}].module,
            ${TEMPLATE_DEPENDENCIES},
            () => (${envOptions})
        );
    `;
}
