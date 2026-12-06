import {beforeEach, describe, expect, it} from '@jest/globals';

import {ImportLiteral} from './ImportLiteral.js';
import {ImportSymbol} from './ImportSymbol.js';
import {ImportWrapper} from './ImportWrapper.js';


describe('constructor', function() {
    it('should accept literals and symbols', function() {
        expect(() => new ImportWrapper([
            new ImportLiteral('a'),
            new ImportSymbol('b')
        ])).not.toThrow();
    });

    it('should throw for wrong args', function() {
        expect(() => new ImportWrapper([
            new ImportLiteral('a'),
            new ImportSymbol('b'),
            'c'
        ])).toThrow('ImportWrapper: all parts should be a symbol or literal instances');
    });
});

describe('push', function() {
    it('should insert new part', function() {
        const importPath = new ImportWrapper();
        importPath.addSymbol('a').addLiteral('b');

        importPath.push(new ImportSymbol('c'));

        expect(importPath.toString()).toBe('arg0 + "b" + arg1');
    });
});

describe('shift', function() {
    it('should return first item', function() {
        const importPath = new ImportWrapper();
        importPath.addSymbol('a').addLiteral('b');

        expect(importPath.shift().toString()).toBe('a');
    });
});

describe('unshift', function() {
    it('should prepend items', function() {
        const importPath = new ImportWrapper();
        importPath.addLiteral('b');
        importPath.unshift(new ImportSymbol('a'));

        expect(importPath.toString()).toBe('arg0 + "b"');
    });
});

describe('concat', function() {
    it('should return new instance', function() {
        const importPath = new ImportWrapper();
        const clone = importPath.concat();

        expect(importPath).not.toBe(clone);
    });
});

describe('startsWith', function() {
    it('should return bool with literals', function() {
        const templateImport = new ImportWrapper();
        templateImport.addLiteral('a').addLiteral('b').addSymbol('c');

        expect(templateImport.startsWith('abc')).toBe(false);
        expect(templateImport.startsWith('ab')).toBe(true);
        expect(templateImport.startsWith('a')).toBe(true);
    });

    it('should return bool with symbol', function() {
        const templateImport = new ImportWrapper();
        templateImport.addSymbol('a').addLiteral('b').addSymbol('c');

        expect(templateImport.startsWith('a')).toBe(false);
    });
});

describe('isDynamic', function() {
    it('should detect paths with symbols', function() {
        const templateImport = new ImportWrapper();
        templateImport.addLiteral('a');

        expect(templateImport.isDynamic()).toBe(false);

        templateImport.addSymbol('b');
        expect(templateImport.isDynamic()).toBe(true);
    });
});

describe('toString', function() {
    let templateImport: ImportWrapper;
    beforeEach(function() {
        templateImport = new ImportWrapper();
        templateImport.addSymbol('a').addLiteral('b');
    });

    it('should return import string', function() {
        expect(templateImport.toString()).toBe(
            'arg0 + "b"'
        );
    });

    it('should distinguish literal text from positional arguments', function() {
        const literal = new ImportWrapper().addLiteral('partials/').addSymbol('name')
            .addLiteral('.mid" + arg1 + ".njk');
        const dynamic = new ImportWrapper().addLiteral('partials/').addSymbol('name')
            .addLiteral('.mid').addSymbol('variant').addLiteral('.njk');

        expect(literal.toString()).toBe(String.raw`"partials/" + arg0 + ".mid\" + arg1 + \".njk"`);
        expect(literal.toString()).not.toBe(dynamic.toString());
    });

    it('should return raw string', function() {
        expect(templateImport.toGlob()).toBe('*b');
    });

    it('should return unquoted string for static paths', function() {
        templateImport.shift();
        expect(templateImport.toString()).toBe('b');
    });

    it('should return quoted string for multiple literals', function() {
        templateImport.shift();
        templateImport.addLiteral('c');
        expect(templateImport.toString()).toBe('"b" + "c"');
    });
});

describe('toArgs', function() {
    it('should return positional names for symbols', function() {
        const templateImport = new ImportWrapper();
        templateImport.addLiteral('a').addLiteral('b');
        expect(templateImport.toArgs()).toEqual([]);

        templateImport.addSymbol('c');
        expect(templateImport.toArgs()).toEqual(['arg0']);
    });
});

describe('toRegExp', function() {
    it('should generate RegExp for path', function() {
        const templateImport = new ImportWrapper();
        templateImport.addLiteral('a/').addSymbol('b').addLiteral('/c/');

        expect(templateImport.toRegExp().test('a/foobar/c/')).toBe(true);
    });
});
