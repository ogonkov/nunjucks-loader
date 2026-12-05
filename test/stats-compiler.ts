import path from 'path';

import {createFsFromVolume, Volume} from 'memfs';
import webpack, {type OutputFileSystem, type Stats} from 'webpack';

import {createTestRegistry} from './registry.js';
import type {CompilerOptions} from './types.js';

const registry = createTestRegistry(path.resolve(import.meta.dirname, '..'));

export function statsCompiler(fixture: string, options: CompilerOptions = {}) {
    const testCase = registry[fixture];

    if (!testCase) {
        throw new Error(`Unknown test case: ${fixture}`);
    }

    const outputFileSystem = createFsFromVolume(new Volume());
    const bundlePath = path.join(import.meta.dirname, 'bundles/bundle.cjs');

    const {promise, resolve, reject} = Promise.withResolvers<{outputFileSystem: typeof outputFileSystem; bundlePath: string; stats: Stats}>();

    const compiler = webpack({
        mode: 'development',
        devtool: false,
        target: 'node',
        context: import.meta.dirname,
        entry: `./${testCase.fixture}`,
        output: {
            libraryTarget: 'commonjs2',
            path: path.join(import.meta.dirname, 'bundles'),
            filename: path.basename(bundlePath),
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
                test: /\.(css|txt|md|svg)$/,
                type: 'asset/resource'
            }]
        },
        resolve: {
            extensionAlias: {'.js': ['.ts', '.js']},
            extensions: ['.ts', '...']
        }
    });

    compiler.outputFileSystem = outputFileSystem as unknown as OutputFileSystem;
    compiler.run(function(error, stats) {
        compiler.close(function(closeError) {
            if (error || closeError) {
                return reject(error || closeError);
            }

            if (!stats) {
                return reject(new Error('Webpack did not return compilation stats'));
            }

            resolve({
                outputFileSystem,
                bundlePath,
                stats
            });
        });
    });

    return promise;
}
