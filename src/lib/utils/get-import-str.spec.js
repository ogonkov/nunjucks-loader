import {expect, it} from '@jest/globals';

import {getImportStr} from './get-import-str.js';

it.each([
    {esModule: true, expected: 'import {read, write} from "./storage.js";'},
    {esModule: false, expected: 'const {read, write} = require("./storage.js");'}
])('groups named imports (esModule: $esModule)', function({esModule, expected}) {
    const importStatement = getImportStr('"./storage.js"', esModule);

    expect(importStatement(['read', 'write'])).toBe(expected);
});
