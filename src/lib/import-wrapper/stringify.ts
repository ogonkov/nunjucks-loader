import type {LoaderContext} from 'webpack';

import {stringifyRequest} from '../utils/stringify-request.js';

import {ImportLiteral} from './ImportLiteral.js';
import type {ImportWrapper} from './ImportWrapper.js';
import {isSymbol} from './is-symbol.js';
import {normalizeTrailingSlash} from './normalize-trailing-slash.js';
import type {ImportLiteralOrSymbol} from './types.js';


export function stringify(loaderContext: LoaderContext<unknown>, templateImport: ImportWrapper) {
    function toStringifiedValue(value: ImportLiteralOrSymbol) {
        if (isSymbol(value)) {
            return value;
        }

        let nextValue = stringifyRequest(loaderContext, value.valueOf());
        return new ImportLiteral(normalizeTrailingSlash(nextValue, value));
    }

    return templateImport.map(toStringifiedValue);
}
