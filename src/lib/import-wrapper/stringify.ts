import type {LoaderContext} from 'webpack';

import {ImportLiteral} from './ImportLiteral.js';
import type {ImportWrapper} from './ImportWrapper.js';
import {isSymbol} from './is-symbol.js';
import type {ImportLiteralOrSymbol} from './types.js';


export function stringify(loaderContext: LoaderContext<unknown>, templateImport: ImportWrapper) {
    function toStringifiedValue(value: ImportLiteralOrSymbol) {
        if (isSymbol(value)) {
            return value;
        }

        const request = value.valueOf();
        const nextValue = loaderContext.utils.contextify(loaderContext.context, request);
        const needsTrailingSlash = request.endsWith('/') && !nextValue.endsWith('/');
        return new ImportLiteral(needsTrailingSlash ? `${nextValue}/` : nextValue);
    }

    return templateImport.map(toStringifiedValue);
}
