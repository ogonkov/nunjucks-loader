import {randomUUID} from 'crypto';
import path from 'path';

import webpack, {type Stats} from 'webpack';

import {createTestRegistry} from './registry.js';
import type {CompilerOptions} from './types.js';

const registry = createTestRegistry(path.resolve(import.meta.dirname, '..'));

export function statsCompiler(fixture: string, options: CompilerOptions = {}) {
    const testCase = registry[fixture];

    if (!testCase) {
        throw new Error(`Unknown test case: ${fixture}`);
    }

    const bundleName = randomUUID();

    const {promise, resolve, reject} = Promise.withResolvers<{bundleName: string; stats: Stats}>();

    webpack({
        mode: 'development',
        devtool: false,
        target: 'node',
        context: import.meta.dirname,
        entry: `./${testCase.fixture}`,
        output: {
            libraryTarget: 'commonjs2',
            path: path.join(import.meta.dirname, 'bundles'),
            filename: `${bundleName}.cjs`,
            assetModuleFilename: 'bundles/[path][name][ext]'
        },
        module: {
            rules: [{
                test: /\.njk$/,
                use: {
                    loader: path.resolve(import.meta.dirname, '../src/index.ts'),
                    options: {...testCase.options, ...options}
                }
            }, {
                test: /\.ts$/,
                exclude: /node_modules/,
                use: 'babel-loader'
            }, {
                test: /\.(css|txt|md|svg)$/,
                type: 'asset/resource'
            }]
        },
        resolve: {
            extensionAlias: {'.js': ['.ts', '.js']},
            extensions: ['.ts', '...']
        }
    }, function(error, stats) {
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

    return promise;
}
