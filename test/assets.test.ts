import {describe, expect, it, jest, test} from '@jest/globals';

import compiler from './compiler.js';

jest.setTimeout(30000);

const loaderOptions = {
    esModule: __USE_ES__
};

describe('Assets', function() {
    test('should fail compilation when a static asset path literal is not a string', async function() {
        const output = compiler('fixtures/assets/non-string-literal.njk', loaderOptions);

        await expect(output).rejects.toThrow('Static asset path literal must be a string');
    });

    test('should load static assets', async function() {
        const output = await compiler('fixtures/assets/template.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render the same image twice', async function() {
        const output = await compiler('fixtures/assets/repeated-image.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should load exported static assets', async function() {
        const output = await compiler('fixtures/assets/template-as.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should load dynamic assets', async function() {
        const output = await compiler('fixtures/assets/dynamic.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should distinguish a literal asset from a dynamic reference with the same key', async function() {
        const output = await compiler('fixtures/assets/reference-collision.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should render equivalent dynamic asset expressions', async function() {
        const output = await compiler('fixtures/assets/equivalent-dynamic-expressions.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should load dynamic assets with property lookups', async function() {
        const output = await compiler('fixtures/assets/dynamic-property-lookup.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should load dynamic assets with trailing slashes', async function() {
        const output = await compiler('fixtures/assets/dynamic-trailing-slash.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    test('should load exported dynamic assets', async function() {
        const output = await compiler('fixtures/assets/dynamic-as.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });

    it('should load variables', async function() {
        const output = await compiler('fixtures/assets/dynamic-variable.njk', loaderOptions);

        await expect(output()).resolves.toMatchSnapshot();
    });
});
