import {describe, expect, jest, test} from '@jest/globals';
import type {ContextBlock} from 'nunjucks';

import runtime from './runtime.js';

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
    test('uses async rendering when the template map contains a dynamic entry', async function() {
        const tpl = runtime({}, {
            templates: {
                'foo.njk': {
                    path: 'foo.njk',
                    module: {
                        root(env, context, frame, runtime, cb) {
                            cb(null, 'Foo');
                        }
                    }
                },
                dynamic: {
                    path: /^partials\/(.+)\.njk$/,
                    module: jest.fn<() => Promise<never>>()
                }
            }
        });

        expect(tpl.isAsync()).toBe(true);
        await expect(tpl.renderAsync('foo.njk')).resolves.toBe('Foo');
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
