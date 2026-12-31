import {getAssetReferences} from './get-asset-references.js';
import {getDependenciesTemplates} from './get-dependencies-templates.js';
import {getExtensionReferences} from './get-extension-references.js';
import {getFilterNames} from './get-filter-names.js';
import {getGlobalCallNames} from './get-global-call-names.js';

export function getTemplateDependencyMetadata(nodes, dynamicTemplates) {
    return {
        templateReferences: getDependenciesTemplates(nodes, dynamicTemplates),
        assetReferences: getAssetReferences(nodes),
        globalCallNames: getGlobalCallNames(nodes),
        filterNames: getFilterNames(nodes),
        extensionReferences: getExtensionReferences(nodes)
    };
}
