import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

import {describe, expect, it} from '@jest/globals';

import {toImportUrl} from './to-import-url.js';

describe('toImportUrl', function() {
    it('should convert absolute paths to file URLs on Windows', function() {
        const importPath = resolve('filter.js');

        expect(toImportUrl(importPath)).toBe(process.platform === 'win32' ?
            pathToFileURL(importPath).href : importPath);
    });

    it.each(['nunjucks', 'node:path', './filter.js', 'file:///filter.js'])(
        'should preserve the module specifier %s', function(importPath) {
            expect(toImportUrl(importPath)).toBe(importPath);
        }
    );
});
