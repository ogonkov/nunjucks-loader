import path from 'path';

const renderData = {
    'fixtures/single.njk': {
        title: 'App',
        href: 'https://example.com'
    },
    'fixtures/child.njk': {
        parent_link: 'https://example.com/1',
        child_link: 'https://example.com/2'
    },
    'fixtures/inheritance.njk': {
        name: 'Joe'
    },
    'fixtures/multiple-same-includes.njk': {
        parent_link: 'https://example.com/parent',
        text: 'Button'
    },
    'fixtures/builtin-filters.njk': {
        text: 'nunjucks foolter'
    },
    'fixtures/builtin-tags.njk': {
        tired: true
    },
    'fixtures/jinja-syntax.njk': {},
    'fixtures/filters/children.njk': {
        title: 'Foobar',
        foo_var: 42
    },
    'fixtures/filters/children.njk?async': {
        title: 'Foobar',
        foo_var: 100500
    },
};

export function createTestGroups(root) {
    const fixture = (file) => path.join(root, 'test/fixtures', file);
    const assetsPaths = [fixture('django_project/app_example/static')];
    const features = {dynamicTemplates: true};
    return [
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
            name: 'dynamicTemplates',
            options: {assetsPaths, features},
            entry: {
                dynamicTemplates: 'fixtures/templates/dynamic.njk',
                dynamicPropertyLookup: 'fixtures/templates/dynamic-property-lookup.njk',
                dynamicFromImport: 'fixtures/templates/dynamic-from-import.njk',
                unsupportedInclude: 'fixtures/templates/unsupported-include.njk',
            }
        },
        {
            name: 'warnings',
            options: {},
            entry: {
                warnings: 'fixtures/templates/dynamic.njk?disabled',
            }
        },
        {
            name: 'overlappingDynamicIncludes',
            options: {searchPaths: [fixture('templates')], features},
            entry: {
                overlappingDynamicIncludes: 'fixtures/templates/overlapping-dynamic-includes.njk',
            }
        },
        {
            name: 'referenceCollisions',
            options: {
                searchPaths: [fixture('templates/reference-collision')],
                assetsPaths: [fixture('assets/reference-collision')],
                features
            },
            entry: {
                templateReferenceCollision: 'fixtures/templates/reference-collision.njk',
                assetReferenceCollision: 'fixtures/assets/reference-collision.njk'
            }
        },
        {
            name: 'staticIncludeCollision',
            options: {searchPaths: [fixture('templates/static-include-collision')]},
            entry: {
                staticIncludeCollision: 'fixtures/templates/static-include-collision.njk'
            }
        },
        {
            name: 'concurrentDynamicIncludes',
            options: {
                features,
                searchPaths: [fixture('')],
                filters: {profileName: fixture('filters/profile-name-filter.js')},
                globals: {foobar: fixture('globals/globals.js')}
            },
            entry: {
                concurrentDynamicIncludes: 'fixtures/templates/concurrent-dynamic-includes.njk',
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
            name: 'wrappedAddons',
            options: {
                extensions: {RemoteExtension: fixture('addons/wrapped-extension.js')},
                filters: {foo: fixture('addons/wrapped-async-filter.js')}
            },
            entry: {
                wrappedAddons: 'fixtures/addons/wrapped.njk',
            }
        },
        {
            name: 'preprocessedAsyncFilter',
            options: {
                searchPaths: [fixture('filters')],
                extensions: {asyncFilterPreprocessor: fixture('filters/async-filter-preprocessor.js')},
                filters: {upperAsync: fixture('filters/upper-async-filter.js')}
            },
            entry: {
                preprocessedAsyncFilter: 'fixtures/filters/preprocessed-async.njk',
            }
        },
        {
            name: 'assets',
            options: {assetsPaths},
            entry: {
                assetStatic: 'fixtures/assets/template.njk',
                assetRepeatedImage: 'fixtures/assets/repeated-image.njk',
                assetStaticAs: 'fixtures/assets/template-as.njk',
                assetDynamic: 'fixtures/assets/dynamic.njk',
                assetEquivalentDynamicExpressions: 'fixtures/assets/equivalent-dynamic-expressions.njk',
                assetDynamicPropertyLookup: 'fixtures/assets/dynamic-property-lookup.njk',
                assetDynamicTrailingSlash: 'fixtures/assets/dynamic-trailing-slash.njk',
                assetDynamicAs: 'fixtures/assets/dynamic-as.njk',
                assetVariables: 'fixtures/assets/dynamic-variable.njk',
            }
        },
        {
            name: 'compilationFailures',
            options: {features},
            entry: {
                missingLiteralInclude: 'fixtures/templates/missing-literal-include.njk',
                missingDynamicInclude: 'fixtures/templates/missing-dynamic-include.njk',
            }
        },
    ];
}

export function createTestRegistry(root) {
    return Object.fromEntries(createTestGroups(root).flatMap(group => Object.values(group.entry).map(fixture => [
        fixture,
        {
            fixture: fixture.split('?')[0],
            options: group.options,
            renderData: renderData[fixture]
        }
    ])));
}
