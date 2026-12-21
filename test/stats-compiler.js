import path from 'path';

import {nanoid} from 'nanoid';
import webpack from 'webpack';

import {createTestRegistry} from './registry';

const registry = createTestRegistry(path.resolve(__dirname, '..'));

export function statsCompiler(fixture, options = {}) {
    const testCase = registry[fixture];

    if (!testCase) {
        throw new Error(`Unknown test case: ${fixture}`);
    }

    const bundleName = nanoid();

    const compiler = webpack({
        mode: 'development',
        devtool: false,
        target: 'node',
        context: __dirname,
        entry: `./${testCase.fixture}`,
        output: {
            libraryTarget: 'commonjs2',
            path: path.join(__dirname, 'bundles'),
            filename: `${bundleName}.js`,
            assetModuleFilename: 'bundles/[path][name][ext]'
        },
        module: {
            rules: [{
                test: /\.njk$/,
                use: {
                    loader: path.resolve(__dirname, '../src/index.js'),
                    options: {...testCase.options, ...options}
                }
            }, {
                test: /\.(css|txt|md)$/,
                type: 'asset/resource'
            }]
        }
    });

    return new Promise(function(resolve, reject) {
        compiler.run(function(error, stats) {
            if (error) {
                return reject(error);
            }

            if (!stats) {
                return reject(new Error('Webpack did not return compilation stats'));
            }

            resolve({
                bundleName,
                stats
            });
        });
    });
}
