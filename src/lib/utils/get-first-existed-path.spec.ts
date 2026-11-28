import path from 'path';

import {expect, test} from '@jest/globals';


import {ImportWrapper} from '../import-wrapper/ImportWrapper.js';

import {getFirstExistedPath} from './get-first-existed-path.js';

test('should throw for non-existed path', async function() {
    await expect(getFirstExistedPath([
        new ImportWrapper().addLiteral('foo.js'),
        new ImportWrapper().addLiteral('bar.js')
    ])).rejects.toThrow(
        'Path not found'
    )
});


test('should resolve dynamic paths with native separators', async function() {
    const prefix = path.resolve(import.meta.dirname,
        '../../../test/fixtures/django_project/app_example/static/foo/bar/dynamic-'
    );
    const dynamicPath = new ImportWrapper()
        .addLiteral(prefix)
        .addSymbol('name')
        .addLiteral('-1.md');

    await expect(getFirstExistedPath([dynamicPath])).resolves.toBe(dynamicPath);
});
