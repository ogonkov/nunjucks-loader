import {TEMPLATE_DEPENDENCIES} from '../constants.js';


export function getLoaderOutput({
    templateImport,
    imports,
    defaultExport,
    precompiled,
    envOptions
}) {
    const {declarations, childTemplates, entries} = imports;
    const buckets = Object.entries(entries).map(([key, localEntries]) =>
        `${key}: {${localEntries.join(',\n                ')}}`
    );

    return `
        ${declarations.join('\n        ')}
        const ${TEMPLATE_DEPENDENCIES} = mergeDependencies(
            [${childTemplates.join(', ')}],
            {
                ${buckets.join(',\n                ')}
            }
        );
        ${precompiled}

        ${defaultExport} createTemplate(
            ${templateImport},
            ${TEMPLATE_DEPENDENCIES}.templates[${templateImport}].module,
            ${TEMPLATE_DEPENDENCIES},
            () => (${envOptions})
        );
    `;
}
