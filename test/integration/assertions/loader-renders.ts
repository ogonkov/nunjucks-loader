import asyncExtensionsCJS from '#dist/cjs/asyncExtensions.cjs';
import asyncFiltersCJS from '#dist/cjs/asyncFilters.cjs';
import builtinFiltersCJS from '#dist/cjs/builtinFilters.cjs';
import builtinTagsCJS from '#dist/cjs/builtinTags.cjs';
import childCJS from '#dist/cjs/child.cjs';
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
import singleCJS from '#dist/cjs/single.cjs';
import wrappedAddonsCJS from '#dist/cjs/wrappedAddons.cjs';
import asyncExtensionsESM from '#dist/esm/asyncExtensions.cjs';
import asyncFiltersESM from '#dist/esm/asyncFilters.cjs';
import builtinFiltersESM from '#dist/esm/builtinFilters.cjs';
import builtinTagsESM from '#dist/esm/builtinTags.cjs';
import childESM from '#dist/esm/child.cjs';
import extensionsBaseESM from '#dist/esm/extensionsBase.cjs';
import extensionsChildESM from '#dist/esm/extensionsChild.cjs';
import extensionsMultipleESM from '#dist/esm/extensionsMultiple.cjs';
import filtersChildrenESM from '#dist/esm/filtersChildren.cjs';
import filtersMultipleESM from '#dist/esm/filtersMultiple.cjs';
import filtersSingleESM from '#dist/esm/filtersSingle.cjs';
import globalsBaseESM from '#dist/esm/globalsBase.cjs';
import globalsChildESM from '#dist/esm/globalsChild.cjs';
import globalsMultipleESM from '#dist/esm/globalsMultiple.cjs';
import inheritanceESM from '#dist/esm/inheritance.cjs';
import jinjaESM from '#dist/esm/jinja.cjs';
import macroESM from '#dist/esm/macro.cjs';
import multipleIncludesESM from '#dist/esm/multipleIncludes.cjs';
import nonRelativeESM from '#dist/esm/nonRelative.cjs';
import singleESM from '#dist/esm/single.cjs';
import wrappedAddonsESM from '#dist/esm/wrappedAddons.cjs';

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
    'fixtures/addons/wrapped.njk': {cjs: wrappedAddonsCJS, esm: wrappedAddonsESM},
};
