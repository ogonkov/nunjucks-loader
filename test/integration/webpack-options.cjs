const path = require('node:path');

const {createTestGroups} = require('../registry.ts');

module.exports = (bundler = 'webpack') => {
    const consumer = process.cwd();
    const groups = createTestGroups(consumer);

    return [false, true].flatMap(esModule => groups.map(({name, entry, options}) => ({
        name: `${esModule ? 'esm' : 'cjs'}-${name}`,
        mode: 'development',
        devtool: false,
        target: 'node',
        context: path.join(consumer, 'test'),
        entry: Object.fromEntries(Object.entries(entry).map(([bundle, fixture]) => [bundle, path.join(consumer, 'test', fixture.split('?')[0])])),
        output: {
            path: path.join(consumer, 'dist', bundler, esModule ? 'esm' : 'cjs'),
            filename: '[name].cjs',
            assetModuleFilename: 'bundles/[path][name][ext]',
            library: {type: 'commonjs2', export: esModule ? 'default' : undefined}
        },
        module: {
            rules: [{
                test: /\.njk$/,
                use: {
                    loader: 'simple-nunjucks-loader',
                    options: {searchPaths: [consumer], ...options, esModule}
                }
            }, {
                test: /\.(css|txt|md)$/,
                type: 'asset/resource'
            }]
        },
        stats: {all: false, warnings: true, errors: true}
    })));
};
