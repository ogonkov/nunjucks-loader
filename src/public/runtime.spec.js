import {describe, expect, jest, test} from '@jest/globals';
import {Environment, precompileString} from 'nunjucks';

import runtime from './runtime.js';

function compile(template) {
    const environment = new Environment();
    const source = precompileString(template, {
        env: environment,
        name: 'template.njk',
        wrapper: templates => templates[0].template
    });

    return new Function(source)();
}

describe('render', function() {
    test.each([false, true])('should render a static template (dynamic templates: %s)', async function(dynamicTemplates) {
        const contextSpy = jest.fn();

        const precompiled = {
            root(env, context, frame, runtime, cb) {
                contextSpy(context.ctx);

                cb(null, 'Foo');
            }
        };
        const tpl = runtime({dynamicTemplates}, {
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

    test.each([
        ['omitted', {}, '0,1 / HELLO'],
        ['true', {checkAddons: true}, '0,1 / HELLO'],
        ['false', {checkAddons: false}, 'custom range / custom:hello']
    ])('registers globals and filters when checkAddons is %s', function(_label, options, expected) {
        const tpl = runtime(options, {
            globals: {
                range: {module: () => 'custom range'}
            },
            filters: {
                upper: {module: value => `custom:${value}`}
            },
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: compile('{{ range(2) }} / {{ "hello" | upper }}')
                }
            }
        });

        expect(tpl.render('foo.njk')).toBe(expected);
    });

    test.each([
        [true, 'initial'],
        [false, 'loaded']
    ])('registers extensions from lazy dependencies when checkAddons is %s', async function(checkAddons, expected) {
        const tpl = runtime({dynamicTemplates: true, checkAddons}, {
            extensions: {
                Example: {module: {value: 'initial'}}
            },
            templates: {
                dynamic: {
                    path: /^partials\/(.+)\.njk$/,
                    module: () => ({
                        __nunjucks_precompiled_template__: {
                            root(env, context, frame, runtime, cb) {
                                cb(null, env.getExtension('Example').value);
                            }
                        },
                        __nunjucks_module_dependencies__: {
                            extensions: {
                                Example: {module: {value: 'loaded'}}
                            }
                        }
                    })
                }
            }
        });

        await expect(tpl.renderAsync('partials/example.njk')).resolves.toBe(expected);
    });
});

describe('isAsync', function() {
    test.each([false, true])('renders a dynamic entry (default export: %s)', async function(hasDefault) {
        const loadPartial = jest.fn((directory, name) => {
            const template = {
                __nunjucks_precompiled_template__: compile('{{ directory }}/{{ name | uppercase }}'),
                __nunjucks_module_dependencies__: {
                    globals: {
                        directory: {module: directory},
                        name: {module: name}
                    },
                    filters: {
                        uppercase: {
                            module: (value) => value.toUpperCase()
                        }
                    }
                }
            };
            return hasDefault ? Promise.resolve({default: template}) : template;
        });
        const tpl = runtime({dynamicTemplates: true}, {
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

    test('keeps rendering synchronous when lazy template metadata is present and the feature is disabled', function() {
        const loadPartial = jest.fn();
        const tpl = runtime({}, {
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: compile('Foo')
                },
                dynamic: {
                    path: /^partials\/(.+)\.njk$/,
                    module: loadPartial
                }
            }
        });

        expect(tpl.isAsync()).toBe(false);
        expect(tpl.render('foo.njk')).toBe('Foo');
        expect(loadPartial).not.toHaveBeenCalled();
    });

    test('should return true with async filters', function() {
        const tpl = runtime({}, {
            globals: undefined,
            extensions: undefined,
            templates: undefined,
            filters: {
                foo: {
                    async: true,
                    module: (value) => value
                }
            }
        });

        expect(tpl.isAsync()).toBe(true);
    });
});
