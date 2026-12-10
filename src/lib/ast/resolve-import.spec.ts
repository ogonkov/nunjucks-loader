import {resolve} from 'node:path';

import {expect, test} from '@jest/globals';

import {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {resolveImports} from './resolve-imports.js';

test('deduplicates equivalent dynamic template expressions', async function() {
    const searchPaths = [resolve(import.meta.dirname, '../../../test/fixtures/templates')];
    const first = new ImportWrapper().addLiteral('partials/p').addSymbol('name').addLiteral('.njk');
    const second = new ImportWrapper().addLiteral('partials/p').addSymbol('name').addLiteral('.', 'njk');

    const imports = await resolveImports(
        [first, second],
        searchPaths,
        path => new Error(`Template "${path}" not found`)
    );

    expect(imports.map(({original}) => original)).toEqual([first]);
});
