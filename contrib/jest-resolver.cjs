const {statSync} = require('node:fs');
const path = require('node:path');
const {fileURLToPath} = require('node:url');

module.exports = (request, options) => {
    const isFilePath = request.startsWith('./') || request.startsWith('../') ||
        path.isAbsolute(request) || request.startsWith('file:');

    if (isFilePath && request.endsWith('.js')) {
        const filename = request.startsWith('file:') ? fileURLToPath(request) : path.resolve(options.basedir, request);
        const typescript = filename.slice(0, -3) + '.ts';

        if (statSync(typescript, {throwIfNoEntry: false})?.isFile()) {
            return options.defaultResolver(typescript, options);
        }
    }

    return options.defaultResolver(request, options);
};
