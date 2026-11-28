import type {LoaderContext} from 'webpack';

/**
 * Convert a module request into a context-relative JavaScript string literal.
 *
 * Webpack contextify resolves the request relative to the loader's context.
 * JSON quoting then escapes the result for insertion into generated code;
 * the returned value includes its surrounding quotation marks.
 */
export function stringifyRequest(loaderContext: LoaderContext<unknown>, request: string) {
    return JSON.stringify(loaderContext.utils.contextify(loaderContext.context, request));
}
