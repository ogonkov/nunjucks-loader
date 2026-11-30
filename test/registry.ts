import path from 'node:path';

import type {TestCase} from './types';

export function createTestRegistry(root: string): Record<string, TestCase> {
    const fixture = (file: string) => path.join(root, 'test/fixtures', file);
    const assetsPaths = [fixture('django_project/app_example/static')];
    const groups = [
        {
            name: 'basic',
            options: {},
            entry: {
                single: 'fixtures/single.njk',
                child: 'fixtures/child.njk',
                inheritance: 'fixtures/inheritance.njk',
                multipleIncludes: 'fixtures/multiple-same-includes.njk',
                builtinFilters: 'fixtures/builtin-filters.njk',
                builtinTags: 'fixtures/builtin-tags.njk',
                macro: 'fixtures/macro.njk',
            }
        },
        {
            name: 'jinja',
            options: {jinjaCompat: true},
            entry: {
                jinja: 'fixtures/jinja-syntax.njk',
            }
        },
        {
            name: 'nonRelative',
            options: {searchPaths: [fixture('django_project/app_example/templates'), root]},
            entry: {
                nonRelative: 'fixtures/django_project/app_example/templates/main/main.njk',
            }
        },
        {
            name: 'warnings',
            options: {assetsPaths},
            entry: {
                warnings: 'fixtures/templates/dynamic.njk',
            }
        },
        {
            name: 'globals',
            options: {globals: {foobar: fixture('globals/globals.js')}},
            entry: {
                globalsBase: 'fixtures/globals/base.njk',
                globalsChild: 'fixtures/globals/child.njk',
                globalsMultiple: 'fixtures/globals/multiple.njk',
            }
        },
        {
            name: 'extensions',
            options: {extensions: {RemoteExtension: fixture('extensions/RemoteExtension.js')}},
            entry: {
                extensionsBase: 'fixtures/extensions/base.njk',
                extensionsChild: 'fixtures/extensions/child.njk',
                extensionsMultiple: 'fixtures/extensions/multiple.njk',
            }
        },
        {
            name: 'asyncExtensions',
            options: {extensions: {RemoteExtension: fixture('extensions/RemoteAsyncExtension.js')}},
            entry: {
                asyncExtensions: 'fixtures/extensions/multiple.njk?async',
            }
        },
        {
            name: 'filters',
            options: {filters: {foo: fixture('filters/foo-filter.js')}},
            entry: {
                filtersSingle: 'fixtures/filters/single.njk',
                filtersMultiple: 'fixtures/filters/multiple.njk',
                filtersChildren: 'fixtures/filters/children.njk',
            }
        },
        {
            name: 'asyncFilters',
            options: {filters: {foo: fixture('filters/foo-filter-async.js')}},
            entry: {
                asyncFilters: 'fixtures/filters/children.njk?async',
            }
        },
        {
            name: 'assets',
            options: {assetsPaths},
            entry: {
                assetStatic: 'fixtures/assets/template.njk',
                assetStaticAs: 'fixtures/assets/template-as.njk',
                assetDynamic: 'fixtures/assets/dynamic.njk',
                assetDynamicTrailingSlash: 'fixtures/assets/dynamic-trailing-slash.njk',
                assetDynamicAs: 'fixtures/assets/dynamic-as.njk',
                assetVariables: 'fixtures/assets/dynamic-variable.njk',
            }
        },
    ];

    return Object.fromEntries(groups.flatMap(group => Object.entries(group.entry).map(([name, fixture]) => [
        fixture,
        {
            name,
            group: group.name,
            fixture: fixture.split('?')[0],
            options: {searchPaths: [root], ...group.options}
        }
    ])));
}
