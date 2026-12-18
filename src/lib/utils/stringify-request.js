/**
 * Return a context-relative module request as a JSON-quoted string literal.
 *
 * @param {Object} loaderContext
 *     Webpack loader context providing context and utils.contextify.
 * @param {string} request
 *     Module request to express relative to the loader's context.
 * @returns {string}
 *     JSON-quoted request ready to embed as a source-code string literal.
 */
export function stringifyRequest(loaderContext, request) {
    return JSON.stringify(loaderContext.utils.contextify(loaderContext.context, request));
}
