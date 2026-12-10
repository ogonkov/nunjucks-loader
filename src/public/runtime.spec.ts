import {describe, expect, jest, test} from '@jest/globals';
import {Environment, precompileString, type ContextBlock} from 'nunjucks';

import {createTemplate, mergeDependencies} from './runtime.js';
import type {CompiledTemplate, RuntimeDependencies} from './types.js';

function compile(template: string, env = new Environment()): CompiledTemplate {
    const source = precompileString(template, {
        env,
        name: 'template.njk',
        wrapper: templates => templates[0].template
    });

    return new Function(source)() as CompiledTemplate;
}

test('merges later child dependencies and then local entries without mutating the children', function() {
    const first = {globals: {inherited: {module: 1}, local: {module: 1}}};
    const second = {globals: {inherited: {module: 2}, local: {module: 2}}};
    const precompiled = compile('');

    const merged = mergeDependencies([
        createTemplate('first.njk', precompiled, first, () => ({})),
        createTemplate('second.njk', precompiled, second, () => ({}))
    ], {globals: {local: {module: 3}}});

    expect(merged.globals).toEqual({inherited: {module: 2}, local: {module: 3}});
    expect(first.globals.inherited.module).toBe(1);
    expect(second.globals.local.module).toBe(2);
});

test('unwraps local addon exports once and preserves filter async metadata', function() {
    const value = {default: 'nested'};
    const falsyDefault = {default: false};
    const filter = (input: unknown) => input;
    const childDependencies = mergeDependencies([], {globals: {inherited: {module: {default: value}}}});
    const child = createTemplate('child.njk', compile(''), childDependencies, () => ({}));

    const merged = mergeDependencies([child], {
        globals: {local: {module: {default: value}}, falsyDefault: {module: falsyDefault}},
        filters: {filter: {module: {default: filter}, async: true}}
    });

    expect(merged.globals.inherited.module).toBe(value);
    expect(merged.globals.local.module).toBe(value);
    expect(merged.globals.falsyDefault.module).toBe(falsyDefault);
    expect(merged.filters.filter).toEqual({module: filter, async: true});
});

describe('createTemplate', function() {
    test('renders a static template synchronously or asynchronously when requested', async function() {
        const contextSpy = jest.fn();

        const precompiled: {root: ContextBlock} = {
            root(env, context, frame, runtime, cb) {
                contextSpy(context.ctx);

                cb(null, 'Foo');
            }
        };
        const dependencies = {
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: precompiled
                }
            }
        };
        const tpl = createTemplate('foo.njk', precompiled, dependencies, () => ({}));
        const asyncTpl = createTemplate('foo.njk', precompiled, dependencies, () => ({isAsyncTemplate: true}));
        const context = {username: 'Joe Doe'};

        expect(tpl(context)).toBe('Foo');
        await expect(asyncTpl(context)).resolves.toBe('Foo');
        expect(contextSpy).toHaveBeenNthCalledWith(1, expect.objectContaining(context));
        expect(contextSpy).toHaveBeenNthCalledWith(2, expect.objectContaining(context));
    });

    test.each([false, true])('renders a dynamic include (default export: %s)', async function(hasDefault) {
        const loadPartial = jest.fn((directory: string, name: string) => {
            const template = createTemplate(
                `partials/${directory}/${name}.njk`,
                compile('{{ directory }}/{{ name | uppercase }}'),
                {
                    globals: {
                        directory: {module: directory},
                        name: {module: name}
                    },
                    filters: {
                        uppercase: {
                            module: (value: string) => value.toUpperCase()
                        }
                    }
                },
                () => ({})
            );
            return hasDefault ? Promise.resolve({default: template}) : template;
        });
        const precompiled = compile('{% include partial or "plain.njk" %}');
        const tpl = createTemplate('foo.njk', precompiled, {
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: precompiled
                },
                'plain.njk': {
                    path: 'plain.njk',
                    module: compile('Foo')
                },
                dynamic: {
                    path: /^partials\/([^/]+)\/(.+)\.njk$/,
                    module: loadPartial
                }
            }
        }, () => ({}));

        await expect(tpl()).resolves.toBe('Foo');
        await expect(tpl({partial: 'partials/nav/header.njk'})).resolves.toBe('nav/HEADER');
        expect(loadPartial).toHaveBeenCalledWith('nav', 'header');
        await expect(tpl({partial: 'missing.njk'})).rejects.toThrow('template not found');
    });

    test('returns a promise when rendering with an async filter', async function() {
        const filter = (value: string, callback: (error: null, result: string) => void) => {
            queueMicrotask(() => callback(null, value.toUpperCase()));
        };
        const env = new Environment().addFilter('uppercase', filter, true);
        const precompiled = compile('{{ name | uppercase }}', env);
        const dependencies: RuntimeDependencies = {
            templates: {'foo.njk': {path: 'foo.njk', module: precompiled}},
            filters: {
                uppercase: {
                    async: true,
                    module: filter
                }
            }
        };
        const tpl = createTemplate('foo.njk', precompiled, dependencies, () => ({}));

        await expect(tpl({name: 'Foo'})).resolves.toBe('FOO');
    });
});
