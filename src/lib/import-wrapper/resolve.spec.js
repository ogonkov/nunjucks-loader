import {expect, it} from '@jest/globals';

import {ImportWrapper} from './ImportWrapper.js';
import {resolve} from './resolve.js';


it('should prepend import', function() {
    const path = 'a';
    const templateImport = new ImportWrapper();
    templateImport.addSymbol('b').addLiteral('c');

    const nextPath = resolve(path, templateImport);
    expect(nextPath.toString()).toMatch(/a(\/|\\)" \+ arg0 \+ "c"$/);
    expect(nextPath.toGlob()).toMatch(/a(\/|\\)\*c/);
});

it('should prepend to literal', function() {
    const path = 'a';
    const templateImport = new ImportWrapper();
    templateImport.addLiteral('b').addSymbol('c');

    const nextPath = resolve(path, templateImport);
    expect(nextPath.toString()).toMatch(/a(\/|\\)b" \+ arg0$/);
    expect(nextPath.toGlob()).toMatch(/a(\/|\\)b\*/);
});
