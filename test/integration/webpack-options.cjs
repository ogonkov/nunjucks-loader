const path = require('node:path');

const {createTestGroups} = require('../registry.ts');

module.exports = (bundler = 'webpack') => {
    const consumer = process.cwd();
    const groups = createTestGroups(consumer).filter(({name}) => name !== 'compilationFailures');

    return [false, true].flatMap(esModule => groups.map(({name, entry, options}) => ({
        name: `${esModule ? 'esm' : 'cjs'}-${name}`,
        mode: 'development',
        devtool: false,
        target: 'node',
        context: path.join(consumer, 'test'),
        entry: Object.fromEntries(Object.entries(entry).map(([bundle, fixture]) => [bundle, path.join(consumer, 'test', fixture.split('?')[0])])),
        output: {
            path: path.join(consumer, 'dist', bundler, esModule ? 'esm' : 'cjs'),
            filename: esModule ? '[name].mjs' : '[name].cjs',
            publicPath: '',
            assetModuleFilename: 'bundles/[path][name][ext]',
            library: {type: esModule ? 'module' : 'commonjs2'}
        },
        module: {
            rules: [{
                test: {
                    or: [/\.njk$/, /[/\\]templates[/\\]reference-collision[/\\]arg0$/]
                },
                use: {
                    loader: 'simple-nunjucks-loader',
                    options: {searchPaths: [consumer], ...options, esModule}
                }
            }, {
                test: {
                    or: [/\.(css|txt|md|svg)$/, /[/\\]assets[/\\]reference-collision[/\\]arg0$/]
                },
                type: 'asset/resource'
            }]
        },
        stats: {all: false, warnings: true, errors: true}
    })));
};
