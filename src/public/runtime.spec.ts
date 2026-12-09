import {describe, expect, jest, test} from '@jest/globals';
import {Environment, precompileString, type ContextBlock} from 'nunjucks';

import {createTemplate, mergeDependencies, runtime} from './runtime.js';
import type {CompiledTemplate} from './types.js';

function compile(template: string): CompiledTemplate {
    const environment = new Environment();
    const source = precompileString(template, {
        env: environment,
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

describe('render', function() {
    test('should render template', async function() {
        const contextSpy = jest.fn();

        const precompiled: {root: ContextBlock} = {
            root(env, context, frame, runtime, cb) {
                contextSpy(context.ctx);

                cb(null, 'Foo');
            }
        };
        const tpl = runtime({}, {
            globals: undefined,
            extensions: undefined,
            filters: undefined,
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: precompiled
                }
            }
        });

        expect(tpl.render('foo.njk', {
            username: 'Joe Doe'
        })).toBe('Foo');
        expect(tpl.isAsync()).toBe(false);
        await expect(tpl.renderAsync('foo.njk', {username: 'Joe Doe'})).resolves.toBe('Foo');
        await expect(tpl.renderAsync('missing.njk')).rejects.toThrow('template not found');
        expect(contextSpy).toHaveBeenCalledWith(
            expect.objectContaining({
                username: 'Joe Doe'
            })
        );
    });
});

describe('isAsync', function() {
    test.each([false, true])('renders a dynamic entry (default export: %s)', async function(hasDefault) {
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
        const tpl = runtime({}, {
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: compile('Foo')
                },
                dynamic: {
                    path: /^partials\/([^/]+)\/(.+)\.njk$/,
                    module: loadPartial
                }
            }
        });

        expect(tpl.isAsync()).toBe(true);
        await expect(tpl.renderAsync('foo.njk')).resolves.toBe('Foo');
        await expect(tpl.renderAsync('partials/nav/header.njk')).resolves.toBe('nav/HEADER');
        expect(loadPartial).toHaveBeenCalledWith('nav', 'header');
        await expect(tpl.renderAsync('missing.njk')).rejects.toThrow('template not found');
    });

    test('should return true with async filters', function() {
        const tpl = runtime({}, {
            globals: undefined,
            extensions: undefined,
            templates: undefined,
            filters: {
                foo: {
                    async: true,
                    module: (value: unknown) => value
                }
            }
        });

        expect(tpl.isAsync()).toBe(true);
    });
});
