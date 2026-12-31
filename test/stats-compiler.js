import path from 'path';

import {nanoid} from 'nanoid';
import webpack from 'webpack';

import {createTestRegistry} from './registry.js';

const registry = createTestRegistry(path.resolve(__dirname, '..'));

export function statsCompiler(fixture, options = {}) {
    return new Promise(function(resolve, reject) {
        const testCase = registry[fixture];

        if (!testCase) {
            return reject(new Error(`Unknown test case: ${fixture}`));
        }

        const bundleName = nanoid();

        webpack({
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
                    test: {
                        or: [/\.njk$/, /[/\\]templates[/\\]reference-collision[/\\]arg0$/]
                    },
                    use: {
                        loader: path.resolve(__dirname, '../src/index.js'),
                        options: {...testCase.options, ...options}
                    }
                }, {
                    test: {
                        or: [/\.(css|txt|md|svg)$/, /[/\\]assets[/\\]reference-collision[/\\]arg0$/]
                    },
                    type: 'asset/resource'
                }]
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
    });
}
