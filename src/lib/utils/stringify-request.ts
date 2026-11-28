import type {LoaderContext} from 'webpack';

/**
 * Return a context-relative module request as a JSON-quoted string literal.
 */
export function stringifyRequest(loaderContext: LoaderContext<unknown>, request: string) {
    return JSON.stringify(loaderContext.utils.contextify(loaderContext.context, request));
}
