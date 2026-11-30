const {createRequire} = require('node:module');
const path = require('node:path');

const {createTestRegistry} = require('../registry.ts');

module.exports = (bundler = 'webpack') => {
    const consumer = process.cwd();
    const loader = bundler === 'rspack'
        ? createRequire(path.join(consumer, 'package.json')).resolve('simple-nunjucks-loader')
        : 'simple-nunjucks-loader';
    const groups = Object.groupBy(Object.values(createTestRegistry(consumer)), testCase => testCase.group);

    return [false, true].flatMap(esModule => Object.entries(groups).map(([name, cases]) => ({
        name: `${esModule ? 'esm' : 'cjs'}-${name}`,
        mode: 'development',
        devtool: false,
        target: 'node',
        context: path.join(consumer, 'test'),
        entry: Object.fromEntries(cases.map(testCase => [testCase.name, path.join(consumer, 'test', testCase.fixture)])),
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
                    loader,
                    options: {searchPaths: [consumer], ...cases[0].options, esModule}
                }
            }, {
                test: /\.(css|txt|md)$/,
                type: 'asset/resource'
            }]
        },
        stats: {all: false, warnings: true, errors: true}
    })));
};
