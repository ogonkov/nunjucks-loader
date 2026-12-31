import asyncExtensionsCJS from '#dist/cjs/asyncExtensions.cjs';
import asyncFiltersCJS from '#dist/cjs/asyncFilters.cjs';
import builtinFiltersCJS from '#dist/cjs/builtinFilters.cjs';
import builtinTagsCJS from '#dist/cjs/builtinTags.cjs';
import childCJS from '#dist/cjs/child.cjs';
import computedPathLookupsCJS from '#dist/cjs/computedPathLookups.cjs';
import dynamicFromImportCJS from '#dist/cjs/dynamicFromImport.cjs';
import dynamicPropertyLookupCJS from '#dist/cjs/dynamicPropertyLookup.cjs';
import dynamicTemplatesCJS from '#dist/cjs/dynamicTemplates.cjs';
import extensionsBaseCJS from '#dist/cjs/extensionsBase.cjs';
import extensionsChildCJS from '#dist/cjs/extensionsChild.cjs';
import extensionsMultipleCJS from '#dist/cjs/extensionsMultiple.cjs';
import filtersChildrenCJS from '#dist/cjs/filtersChildren.cjs';
import filtersMultipleCJS from '#dist/cjs/filtersMultiple.cjs';
import filtersSingleCJS from '#dist/cjs/filtersSingle.cjs';
import globalsBaseCJS from '#dist/cjs/globalsBase.cjs';
import globalsChildCJS from '#dist/cjs/globalsChild.cjs';
import globalsMultipleCJS from '#dist/cjs/globalsMultiple.cjs';
import inheritanceCJS from '#dist/cjs/inheritance.cjs';
import jinjaCJS from '#dist/cjs/jinja.cjs';
import macroCJS from '#dist/cjs/macro.cjs';
import multipleIncludesCJS from '#dist/cjs/multipleIncludes.cjs';
import nonRelativeCJS from '#dist/cjs/nonRelative.cjs';
import overlappingDynamicIncludesCJS from '#dist/cjs/overlappingDynamicIncludes.cjs';
import preprocessedAsyncFilterCJS from '#dist/cjs/preprocessedAsyncFilter.cjs';
import singleCJS from '#dist/cjs/single.cjs';
import staticIncludeCollisionCJS from '#dist/cjs/staticIncludeCollision.cjs';
import templateReferenceCollisionCJS from '#dist/cjs/templateReferenceCollision.cjs';
import asyncExtensionsESM from '#dist/esm/asyncExtensions.mjs';
import asyncFiltersESM from '#dist/esm/asyncFilters.mjs';
import builtinFiltersESM from '#dist/esm/builtinFilters.mjs';
import builtinTagsESM from '#dist/esm/builtinTags.mjs';
import childESM from '#dist/esm/child.mjs';
import computedPathLookupsESM from '#dist/esm/computedPathLookups.mjs';
import dynamicFromImportESM from '#dist/esm/dynamicFromImport.mjs';
import dynamicPropertyLookupESM from '#dist/esm/dynamicPropertyLookup.mjs';
import dynamicTemplatesESM from '#dist/esm/dynamicTemplates.mjs';
import extensionsBaseESM from '#dist/esm/extensionsBase.mjs';
import extensionsChildESM from '#dist/esm/extensionsChild.mjs';
import extensionsMultipleESM from '#dist/esm/extensionsMultiple.mjs';
import filtersChildrenESM from '#dist/esm/filtersChildren.mjs';
import filtersMultipleESM from '#dist/esm/filtersMultiple.mjs';
import filtersSingleESM from '#dist/esm/filtersSingle.mjs';
import globalsBaseESM from '#dist/esm/globalsBase.mjs';
import globalsChildESM from '#dist/esm/globalsChild.mjs';
import globalsMultipleESM from '#dist/esm/globalsMultiple.mjs';
import inheritanceESM from '#dist/esm/inheritance.mjs';
import jinjaESM from '#dist/esm/jinja.mjs';
import macroESM from '#dist/esm/macro.mjs';
import multipleIncludesESM from '#dist/esm/multipleIncludes.mjs';
import nonRelativeESM from '#dist/esm/nonRelative.mjs';
import overlappingDynamicIncludesESM from '#dist/esm/overlappingDynamicIncludes.mjs';
import preprocessedAsyncFilterESM from '#dist/esm/preprocessedAsyncFilter.mjs';
import singleESM from '#dist/esm/single.mjs';
import staticIncludeCollisionESM from '#dist/esm/staticIncludeCollision.mjs';
import templateReferenceCollisionESM from '#dist/esm/templateReferenceCollision.mjs';

export const renders = {
    'fixtures/single.njk': {cjs: singleCJS, esm: singleESM},
    'fixtures/child.njk': {cjs: childCJS, esm: childESM},
    'fixtures/inheritance.njk': {cjs: inheritanceCJS, esm: inheritanceESM},
    'fixtures/multiple-same-includes.njk': {cjs: multipleIncludesCJS, esm: multipleIncludesESM},
    'fixtures/builtin-filters.njk': {cjs: builtinFiltersCJS, esm: builtinFiltersESM},
    'fixtures/builtin-tags.njk': {cjs: builtinTagsCJS, esm: builtinTagsESM},
    'fixtures/macro.njk': {cjs: macroCJS, esm: macroESM},
    'fixtures/jinja-syntax.njk': {cjs: jinjaCJS, esm: jinjaESM},
    'fixtures/django_project/app_example/templates/main/main.njk': {cjs: nonRelativeCJS, esm: nonRelativeESM},
    'fixtures/templates/dynamic.njk': {cjs: dynamicTemplatesCJS, esm: dynamicTemplatesESM},
    'fixtures/templates/dynamic-property-lookup.njk': {cjs: dynamicPropertyLookupCJS, esm: dynamicPropertyLookupESM},
    'fixtures/templates/computed-path-lookups.njk': {cjs: computedPathLookupsCJS, esm: computedPathLookupsESM},
    'fixtures/templates/dynamic-from-import.njk': {cjs: dynamicFromImportCJS, esm: dynamicFromImportESM},
    'fixtures/templates/overlapping-dynamic-includes.njk': {cjs: overlappingDynamicIncludesCJS, esm: overlappingDynamicIncludesESM},
    'fixtures/templates/reference-collision.njk': {cjs: templateReferenceCollisionCJS, esm: templateReferenceCollisionESM},
    'fixtures/templates/static-include-collision.njk': {cjs: staticIncludeCollisionCJS, esm: staticIncludeCollisionESM},
    'fixtures/globals/base.njk': {cjs: globalsBaseCJS, esm: globalsBaseESM},
    'fixtures/globals/child.njk': {cjs: globalsChildCJS, esm: globalsChildESM},
    'fixtures/globals/multiple.njk': {cjs: globalsMultipleCJS, esm: globalsMultipleESM},
    'fixtures/extensions/base.njk': {cjs: extensionsBaseCJS, esm: extensionsBaseESM},
    'fixtures/extensions/child.njk': {cjs: extensionsChildCJS, esm: extensionsChildESM},
    'fixtures/extensions/multiple.njk': {cjs: extensionsMultipleCJS, esm: extensionsMultipleESM},
    'fixtures/extensions/multiple.njk?async': {cjs: asyncExtensionsCJS, esm: asyncExtensionsESM},
    'fixtures/filters/single.njk': {cjs: filtersSingleCJS, esm: filtersSingleESM},
    'fixtures/filters/multiple.njk': {cjs: filtersMultipleCJS, esm: filtersMultipleESM},
    'fixtures/filters/children.njk': {cjs: filtersChildrenCJS, esm: filtersChildrenESM},
    'fixtures/filters/children.njk?async': {cjs: asyncFiltersCJS, esm: asyncFiltersESM},
    'fixtures/filters/preprocessed-async.njk': {cjs: preprocessedAsyncFilterCJS, esm: preprocessedAsyncFilterESM},
};
