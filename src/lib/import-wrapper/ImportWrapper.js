import {getStringHash} from '../utils/get-string-base64-hash.js';
import {toRegExpSource} from '../utils/to-regexp-source.js';
import {unquote} from '../utils/unquote.js';

import {ImportLiteral} from './ImportLiteral.js';
import {ImportSymbol} from './ImportSymbol.js';
import {getType} from './get-type.js';
import {isSymbol} from './is-symbol.js';
import {optimizeImportLiterals} from './optimize-import-literals.js';
import {throwNotSymbolOrLiteral} from './throw-not-symbol-or-literal.js';


function setImportValue(instance, importValue) {
    instance.importValue = importValue;
    instance._optimizedImportValue = optimizeImportLiterals(importValue);
}

/**
 * @typedef {(ImportLiteral | ImportSymbol)} ImportLiteralOrSymbol
 */

/**
 * Wrapper for manage import strings
 */
export class ImportWrapper {
    importValue;
    _optimizedImportValue;

    constructor(importValue = []) {
        throwNotSymbolOrLiteral('ImportWrapper', importValue);

        let value = [];
        value = value.concat(importValue);

        setImportValue(this, value);
    }

    /**
     * @param {ImportLiteralOrSymbol[]} value
     * @returns {ImportWrapper}
     */
    push(...value) {
        throwNotSymbolOrLiteral('ImportWrapper#push', value);

        setImportValue(this, [
            ...this.importValue,
            ...value
        ]);

        return this;
    }

    /**
     * @param {...string} value
     * @returns {ImportWrapper}
     */
    addSymbol(...value) {
        return this.push(...value.map((value) => new ImportSymbol(value)));
    }

    /**
     * @param {...string} value
     * @returns {ImportWrapper}
     */
    addLiteral(...value) {
        return this.push(...value.map((value) => new ImportLiteral(value)));
    }

    /**
     * @returns {ImportLiteralOrSymbol}
     */
    shift() {
        const [item, ...importValue] = this.importValue;
        setImportValue(this, importValue);

        return item;
    }

    /**
     * @param {...ImportLiteralOrSymbol} value
     * @returns {ImportWrapper}
     */
    unshift(...value) {
        if (value.length === 0) {
            return this;
        }

        throwNotSymbolOrLiteral('ImportWrapper#unshift', value);

        setImportValue(this, [
            ...value,
            ...this.importValue
        ]);

        return this;
    }

    /**
     * @param {...ImportLiteralOrSymbol} value
     * @returns {ImportWrapper}
     */
    concat(...value) {
        return new ImportWrapper([
            ...this.importValue,
            ...value
        ]);
    }

    map(callback) {
        return new ImportWrapper(this.importValue.map(callback));
    }

    /**
     * @param {string} str
     * @returns {boolean}
     */
    startsWith(str) {
        const [item] = this._optimizedImportValue;
        if (getType(item) !== 'ImportLiteral' || item === void 0) {
            return false;
        }

        return item.value.startsWith(str);
    }

    isDynamic() {
        return this.importValue.some(isSymbol);
    }

    getHash() {
        return getStringHash(this.isDynamic() ? this.toRegExp().toString() : this.toString());
    }

    /**
     * @param {boolean} [mapSymbols=true] Use positional parameter names for symbols.
     * @returns {string}
     */
    toString(mapSymbols = true) {
        const isDynamic = this.isDynamic();
        if (mapSymbols && isDynamic) {
            const args = this.toArgs();
            let position = 0;
            return this.importValue.map((part) => (
                isSymbol(part) ? args[position++] : part
            )).join(' + ');
        }

        const string = this.importValue.join(' + ');
        if (!isDynamic && this.importValue.length === 1) {
            return unquote(string);
        }

        return string;
    }

    /**
     * @returns {string}
     */
    toGlob() {
        return this.importValue.reduce(function toGlob(glob, item) {
            if (!glob) {
                return item.toGlob();
            }

            return `${glob}${item.toGlob()}`;
        }, '');
    }

    /**
     * List of positional parameter names for the dynamic parts.
     *
     * @returns {string[]}
     */
    toArgs() {
        return this.importValue.filter(isSymbol).map((_, position) => `arg${position}`);
    }

    toRegExp() {
        const regexpSource = this.importValue.reduce(function(regex, value) {
            let valueRegexp;
            if (isSymbol(value)) {
                valueRegexp = '(.+)';
            } else {
                valueRegexp = toRegExpSource(value.valueOf());
            }

            if (regex === '') {
                return valueRegexp;
            }

            return `${regex}${valueRegexp}`;
        }, '');

        return new RegExp(`^${regexpSource}$`);
    }
}
