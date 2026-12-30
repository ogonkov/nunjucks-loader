import path from 'path';

import {describe, expect, it, jest} from '@jest/globals';

import {AddonWrapper} from './AddonWrapper.js';
import {FilterWrapper} from './FilterWrapper.js';
import {addonsLoader} from './addons-loader.js';

describe('constructor', function() {
    it('should throw with wrong name', function() {
        expect(() => new AddonWrapper({})).toThrowErrorMatchingSnapshot();
    });

    it('should throw w/out import path', function() {
        expect(() => new AddonWrapper({
            name: 'foo'
        })).toThrowErrorMatchingSnapshot();
    });

    it('should throw w/out type', function() {
        expect(() => new AddonWrapper({
            name: 'foo',
            importPath: 'bar'
        })).toThrowErrorMatchingSnapshot();
    });

    it('should throw with wrong es flag', function() {
        expect(() => new AddonWrapper({
            name: 'foo',
            importPath: 'bar',
            type: 'x'
        })).toThrowErrorMatchingSnapshot();
    });
});

describe('instance', function() {
    it('should return the cached module after loading', async function() {
        const addon = new AddonWrapper({
            name: 'path',
            importPath: 'path',
            type: 'globals',
            es: false,
            // Loading an instance does not access the webpack context.
            loaderContext: {}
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

function loadAddon(type, value) {
    const importPath = 'test-addon';
    jest.resetModules();
    jest.doMock(importPath, () => value, {virtual: true});

    const options = {
        name: 'example',
        type,
        importPath,
        es: false,
        loaderContext: {}
    };
    return type === 'filters' ? new FilterWrapper(options) : new AddonWrapper(options);
}

describe('addon module shape', function() {
    const filter = () => {};
    const extension = {tags: ['example'], parse() {}};

    it.each([
        ['direct', filter],
        ['wrapped', {default: filter}]
    ])('should load and cache a %s filter', async function(_shape, value) {
        const addon = loadAddon('filters', value);

        await expect(addon.instance).resolves.toBe(filter);
        expect(addon.instance).toBe(filter);
    });

    it.each([
        ['direct', extension],
        ['wrapped', {default: extension}],
        ['with mixed tags', {...extension, tags: [false, 'example']}]
    ])('should load an extension %s', async function(_shape, value) {
        await expect(loadAddon('extensions', value).instance).resolves.toEqual(
            expect.objectContaining({tags: expect.arrayContaining(['example']), parse: expect.any(Function)})
        );
    });

    it.each([
        ['filters', {}],
        ['filters', {default: {}}],
        ['extensions', null],
        ['extensions', {parse() {}}],
        ['extensions', {...extension, tags: []}],
        ['extensions', {...extension, tags: [false]}],
        ['extensions', {...extension, tags: 'example'}],
        ['extensions', {...extension, parse: true}],
        ['extensions', {default: {...extension, tags: []}}]
    ])('should reject an invalid %s export %p', async function(type, value) {
        await expect(loadAddon(type, value).instance).rejects.toThrow(
            new TypeError(`AddonWrapper: invalid ${type} module "example"`)
        );
    });

    it('should preserve other addon types', async function() {
        await expect(loadAddon('globals', {value: 42}).instance).resolves.toEqual({value: 42});
    });
});
