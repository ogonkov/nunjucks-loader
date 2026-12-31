import path from 'node:path';

import {afterEach, describe, expect, jest, test} from '@jest/globals';


import compiler from './compiler.js';
import {createTestRegistry} from './registry.js';

jest.setTimeout(30000);

const registry = createTestRegistry(path.resolve(import.meta.dirname, '..'));

const loaderBaseOptions = {
    esModule: __USE_ES__
};

afterEach(() => {
    jest.useRealTimers();
});

describe('Simple compilation', function() {
    test('should compile single files', async function() {
        const output = await compiler('fixtures/single.njk', loaderBaseOptions);

        expect(output(registry['fixtures/single.njk'].renderData)).toMatchSnapshot();
    });

    test('should compile templates with inheritance', async function() {
        const output = await compiler('fixtures/child.njk', loaderBaseOptions);

        expect(output(registry['fixtures/child.njk'].renderData)).toMatchSnapshot();
    });

    test('should inherit from parent with super', async function() {
        const output = await compiler('fixtures/inheritance.njk', loaderBaseOptions);

        expect(output(registry['fixtures/inheritance.njk'].renderData)).toMatchSnapshot();
    });

    test('should compile templates with multiple includes', async function() {
        const output = await compiler('fixtures/multiple-same-includes.njk', loaderBaseOptions);

        expect(output(registry['fixtures/multiple-same-includes.njk'].renderData)).toMatchSnapshot()
    });

    test('should compile templates with filters', async function() {
        const output = await compiler('fixtures/builtin-filters.njk', loaderBaseOptions);

        expect(output(registry['fixtures/builtin-filters.njk'].renderData)).toMatchSnapshot();
    });

    test('should compile builtin tags', async function() {
        const output = await compiler('fixtures/builtin-tags.njk', loaderBaseOptions);

        expect(output(registry['fixtures/builtin-tags.njk'].renderData)).toMatchSnapshot();
    });

    test('should compile macro', async function() {
        const output = await compiler('fixtures/macro.njk', loaderBaseOptions);

        expect(output()).toMatchSnapshot();
    });

    test('should install Jinja compat', async function() {
        const output = await compiler('fixtures/jinja-syntax.njk', loaderBaseOptions);

        expect(output(registry['fixtures/jinja-syntax.njk'].renderData)).toMatchSnapshot();
    })
});

describe('Advanced compilation', function() {
    test('should compile templates with non-relative paths', async function() {
        const output = await compiler('fixtures/django_project/app_example/templates/main/main.njk', loaderBaseOptions);

        expect(output()).toMatchSnapshot();
    });

    test('should render dynamic template dependencies', async function() {
        const output = await compiler('fixtures/templates/dynamic.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render a dynamic include with a property lookup', async function() {
        const output = await compiler('fixtures/templates/dynamic-property-lookup.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render template and asset paths with computed lookups', async function() {
        const output = await compiler('fixtures/templates/computed-path-lookups.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render a macro imported with dynamic from import', async function() {
        const output = await compiler('fixtures/templates/dynamic-from-import.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should distinguish dynamic includes with overlapping paths', async function() {
        const output = await compiler('fixtures/templates/overlapping-dynamic-includes.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should distinguish a literal include from a dynamic reference with the same key', async function() {
        const output = await compiler('fixtures/templates/reference-collision.njk', loaderBaseOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render distinct static includes with the same hash', async function() {
        const output = await compiler('fixtures/templates/static-include-collision.njk', loaderBaseOptions);

        expect(output()).toMatchSnapshot();
    });

    test('should register dynamic template globals in overlapping renders', async function() {
        const output = await compiler('fixtures/templates/concurrent-dynamic-includes.njk', loaderBaseOptions);
        const profile = {firstName: 'Ada', lastName: 'Lovelace'};
        const pendingProfile = Promise.withResolvers<typeof profile>();
        const firstRender = output({profile: pendingProfile.promise});
        const secondRender = await output({profile: Promise.resolve(profile)});
        pendingProfile.resolve(profile);

        expect(secondRender).toContain('<h1>Ada Lovelace</h1>');
        expect(secondRender).toContain('globals returned value');
        await expect(firstRender).resolves.toBe(secondRender);
    });

    test('should fail compilation when an include path literal is not a string', async function() {
        const output = compiler('fixtures/templates/unsupported-include.njk', loaderBaseOptions);

        await expect(output).rejects.toThrow('ImportLiteral: value should be a string');
    });

    test('should fail compilation when a literal include is missing despite ignore missing', async function() {
        const output = compiler('fixtures/templates/missing-literal-include.njk', loaderBaseOptions);

        await expect(output).rejects.toThrow('Template "./unavailable-partial.njk" not found');
    });

    test('should fail compilation when a dynamic include pattern has no matches despite ignore missing', async function() {
        const output = compiler('fixtures/templates/missing-dynamic-include.njk', loaderBaseOptions);

        await expect(output).rejects.toThrow('Template ""./unavailable-partial-" + name + ".njk"" not found');
    });

    describe('globals', function() {
        test('should compile with given globals', async function() {
            const output = await compiler('fixtures/globals/base.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile globals in parent templates', async function() {
            const output = await compiler('fixtures/globals/child.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile multiple instances of same global', async function() {
            const output = await compiler('fixtures/globals/multiple.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        })
    });

    describe('extensions', function() {
        test('should compile custom tags', async function() {
            const output = await compiler('fixtures/extensions/base.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile custom tags from parent template', async function() {
            const output = await compiler('fixtures/extensions/child.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile multiple instances of same tag', async function() {
            const output = await compiler('fixtures/extensions/multiple.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile async extensions', async function() {
            const output = await compiler('fixtures/extensions/multiple.njk?async', loaderBaseOptions);

            jest.useFakeTimers();

            const asyncRender = output();

            jest.runAllTimers();

            await expect(asyncRender).resolves.toMatchSnapshot();

        });

        test('should compile static include whose child uses an async extension', async function() {
            const output = await compiler('fixtures/extensions/include.njk?async', loaderBaseOptions);

            jest.useFakeTimers();

            const asyncRender = output();

            jest.runAllTimers();

            await expect(asyncRender).resolves.toContain('<div id="el100500">(async):');
        });

        test('should compile inherited template whose parent uses an async extension', async function() {
            const output = await compiler('fixtures/extensions/child.njk?async', loaderBaseOptions);

            jest.useFakeTimers();

            const asyncRender = output();

            jest.runAllTimers();

            const result = await asyncRender;

            expect(result).toContain('<div id="el100500">(async):');
            expect(result).toContain('<p>Child template for custom tag check</p>');
        });
    });

    describe('filters', function() {
        test('should compile single filter instance', async function() {
            const output = await compiler('fixtures/filters/single.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should fail compilation when a configured filter module is missing', async function() {
            const fixture = 'fixtures/filters/single.njk';
            const options = {
                ...loaderBaseOptions,
                filters: {
                    ...registry[fixture].options.filters,
                    unused: path.join(import.meta.dirname, 'fixtures/filters/missing-filter.js')
                }
            };
            await expect(compiler(fixture, options)).rejects.toThrow('missing-filter.js');
        });

        test('should compile multiple instances of same filter', async function() {
            const output = await compiler('fixtures/filters/multiple.njk', loaderBaseOptions);

            expect(output()).toMatchSnapshot();
        });

        test('should compile filters in inherited templates', async function() {
            const output = await compiler('fixtures/filters/children.njk', loaderBaseOptions);

            expect(output(registry['fixtures/filters/children.njk'].renderData)).toMatchSnapshot()
        });

        test('should compile async filters', async function() {
            const output = await compiler('fixtures/filters/children.njk?async', loaderBaseOptions);

            jest.useFakeTimers();

            const asyncRender = output(registry['fixtures/filters/children.njk?async'].renderData);

            jest.runAllTimers();

            const result = await asyncRender;

            expect(result).toMatchSnapshot();

        });

        test('should compile async filters added by an extension preprocessor', async function() {
            const output = await compiler('fixtures/filters/preprocessed-async.njk', loaderBaseOptions);

            await expect(output()).resolves.toMatchSnapshot();
        });
    });
});
