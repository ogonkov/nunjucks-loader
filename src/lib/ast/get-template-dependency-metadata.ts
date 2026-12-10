import type {nodes} from 'nunjucks';

import {getAssetReferences} from './get-asset-references.js';
import {getDependenciesTemplates} from './get-dependencies-templates.js';
import {getExtensionReferences} from './get-extension-references.js';
import {getFilterNames} from './get-filter-names.js';
import {getGlobalCallNames} from './get-global-call-names.js';
import type {TemplateDependencyMetadata} from './types.js';

export function getTemplateDependencyMetadata(nodes: nodes.Root): TemplateDependencyMetadata {
    return {
        templateReferences: getDependenciesTemplates(nodes),
        assetReferences: getAssetReferences(nodes),
        globalCallNames: getGlobalCallNames(nodes),
        filterNames: getFilterNames(nodes),
        extensionReferences: getExtensionReferences(nodes)
    };
}
