import {expect, it} from '@jest/globals';

import {ImportLiteral} from './ImportLiteral.js';
import {ImportSymbol} from './ImportSymbol.js';
import {getType} from './get-type.js';


it('should return type of instance tag', function() {
    const literalInstance = new ImportLiteral('a');
    expect(getType(literalInstance)).toBe('ImportLiteral');

    const symbolInstance = new ImportSymbol('b');
    expect(getType(symbolInstance)).toBe('ImportSymbol');
});
