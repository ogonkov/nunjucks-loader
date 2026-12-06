import type {ResolvedImport} from '../ast/types.js';

import {isUniqueObject} from './is-unique-object.js';


export const isUniqueTemplate = isUniqueObject(getTemplateIndex);

function getTemplateIndex(list: ResolvedImport[], templateDescriptor: ResolvedImport) {
    const {original: templateImport, resolved: templatePath} = templateDescriptor;
    return list.findIndex(function compareImports({original: itemImport, resolved: itemPath}) {
        return (
            itemImport.toString() === templateImport.toString() &&
            itemPath.toString() === templatePath.toString()
        );
    });
}
