import path from 'path';

import {describe, expect, it} from '@jest/globals';
import type {LoaderContext} from 'webpack';

import {AddonWrapper} from './AddonWrapper.js';
import {FilterWrapper} from './FilterWrapper.js';
import {addonsLoader} from './addons-loader.js';

describe('constructor', function() {
    it('should throw with wrong name', function() {
        // @ts-expect-error Intentionally incomplete options exercise runtime validation.
        expect(() => new AddonWrapper({})).toThrowErrorMatchingSnapshot();
    });

    it('should throw w/out import path', function() {
        // @ts-expect-error Intentionally incomplete options exercise runtime validation.
        expect(() => new AddonWrapper({
            name: 'foo'
        })).toThrowErrorMatchingSnapshot();
    });

    it('should throw w/out type', function() {
        // @ts-expect-error Intentionally incomplete options exercise runtime validation.
        expect(() => new AddonWrapper({
            name: 'foo',
            importPath: 'bar'
        })).toThrowErrorMatchingSnapshot();
    });

    it('should throw with wrong es flag', function() {
        // @ts-expect-error Intentionally incomplete options exercise runtime validation.
        expect(() => new AddonWrapper({
            name: 'foo',
            importPath: 'bar',
            type: 'x'
        })).toThrowErrorMatchingSnapshot();
    });
});

describe('instance', function() {
    it('should return the cached module after loading', async function() {
        const addon = new AddonWrapper<typeof path>({
            name: 'path',
            importPath: 'path',
            type: 'globals',
            es: false,
            // Loading an instance does not access the webpack context.
            loaderContext: {} as LoaderContext<unknown>
        });
        const pending = addon.instance;
        expect(pending).toBeInstanceOf(Promise);

        const [loaded] = await addonsLoader([addon]);

        expect(await pending).toBe(path);
        expect(loaded).toBe(addon);
        expect(loaded.instance).toBe(path);
        expect(loaded.instance.join('a', 'b')).toBe(path.join('a', 'b'));
    });
});

function loadAddon(type: string, value: string) {
    const options = {
        name: 'example',
        type,
        importPath: `data:text/javascript,${encodeURIComponent(`export default ${value}`)}`,
        es: true,
        loaderContext: {} as LoaderContext<unknown>
    };
    return type === 'filters' ? new FilterWrapper(options) : new AddonWrapper(options);
}

describe('addon module shape', function() {
    it.each(['function filter() {}', '{default: function filter() {}}'])(
        'should load and cache a filter exported as %s', async function(value) {
            const addon = loadAddon('filters', value);
            const filter = await addon.instance;

            expect(typeof filter).toBe('function');
            expect(addon.instance).toBe(filter);
        }
    );

    it.each([
        '{tags: ["example"], parse() {}}',
        '{default: {tags: ["example"], parse() {}}}',
        '{tags: [false, "example"], parse() {}}'
    ])('should load an extension exported as %s', async function(value) {
        await expect(loadAddon('extensions', value).instance).resolves.toEqual(expect.objectContaining({
            tags: expect.arrayContaining(['example']),
            parse: expect.any(Function)
        }));
    });

    it.each([
        ['filters', '{}'],
        ['filters', '{default: {}}'],
        ['extensions', 'null'],
        ['extensions', '{parse() {}}'],
        ['extensions', '{tags: [], parse() {}}'],
        ['extensions', '{tags: [false], parse() {}}'],
        ['extensions', '{tags: "example", parse() {}}'],
        ['extensions', '{tags: ["example"], parse: true}'],
        ['extensions', '{default: {tags: [], parse() {}}}']
    ])('should reject an invalid %s export %s', async function(type, value) {
        await expect(loadAddon(type, value).instance).rejects.toThrow(
            new TypeError(`AddonWrapper: invalid ${type} module "example"`)
        );
    });

    it('should preserve other addon types', async function() {
        await expect(loadAddon('globals', '{value: 42}').instance).resolves.toEqual({value: 42});
    });
});
