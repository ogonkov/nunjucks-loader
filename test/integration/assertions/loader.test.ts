import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';

import {renders} from './loader-renders.js';
import {describe, test} from './node-testing.js';
import {snapshotOptions, snapshotPath} from './snapshot.js';
import type {BuildStats} from './types.js';

const {resolve} = createRequire(path.resolve('package.json'));

for (const [mode, compiler] of renders) {
    const loaderBaseOptions = {
        esModule: mode === 'esm'
    };

    describe(`Simple compilation (${mode})`, function() {
        test('should compile single files', function() {
            const output = compiler('fixtures/single.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                title: 'App',
                href: 'https://example.com'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with inheritance', function() {
            const output = compiler('fixtures/child.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                parent_link: 'https://example.com/1',
                child_link: 'https://example.com/2'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should inherit from parent with super', function() {
            const output = compiler('fixtures/inheritance.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                name: 'Joe'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with multiple includes', function() {
            const output = compiler('fixtures/multiple-same-includes.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                parent_link: 'https://example.com/parent',
                text: 'Button'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with filters', function() {
            const output = compiler('fixtures/builtin-filters.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                text: 'nunjucks foolter'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile builtin tags', function() {
            const output = compiler('fixtures/builtin-tags.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({
                tired: true
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile macro', function() {
            const output = compiler('fixtures/macro.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
        });

        test('should install Jinja compat', function() {
            const output = compiler('fixtures/jinja-syntax.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output({}), snapshotPath(this), snapshotOptions);
        })
    });

    describe(`Advanced compilation (${mode})`, function() {
        test('should compile templates with non-relative paths', function() {
            const output = compiler('fixtures/django_project/app_example/templates/main/main.njk', loaderBaseOptions);

            this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
        });

        test('should output warning for dynamic templates imports', async function() {
            const stats: BuildStats = JSON.parse(await readFile(resolve('#dist/stats.json'), 'utf8'));
            const warnings = stats.children.find(child => child.name === `${mode}-warnings`)?.warnings;

            assert.ok(warnings?.some(warning => warning.message.includes('Skipping "test/fixtures/assets/" + name.')));
            assert.ok(warnings?.some(warning => warning.message.includes('Skipping "test/fixtures/" + macroName + "-macro.njk".')));
        });

        describe('globals', function() {
            test('should compile with given globals', function() {
                const output = compiler('fixtures/globals/base.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile globals in parent templates', function() {
                const output = compiler('fixtures/globals/child.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same global', function() {
                const output = compiler('fixtures/globals/multiple.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            })
        });

        describe('extensions', function() {
            test('should compile custom tags', function() {
                const output = compiler('fixtures/extensions/base.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile custom tags from parent template', function() {
                const output = compiler('fixtures/extensions/child.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same tag', function() {
                const output = compiler('fixtures/extensions/multiple.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile async extensions', async function() {
                const output = compiler('fixtures/extensions/multiple.njk?async', loaderBaseOptions);

                this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
            });
        });

        describe('filters', function() {
            test('should compile single filter instance', function() {
                const output = compiler('fixtures/filters/single.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same filter', function() {
                const output = compiler('fixtures/filters/multiple.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile filters in inherited templates', function() {
                const output = compiler('fixtures/filters/children.njk', loaderBaseOptions);

                this.assert.fileSnapshot(output({
                    title: 'Foobar',
                    foo_var: 42
                }), snapshotPath(this), snapshotOptions);
            });

            test('should compile async filters', async function() {
                const output = compiler('fixtures/filters/children.njk?async', loaderBaseOptions);

                const asyncRender = output({
                    title: 'Foobar',
                    foo_var: 100500
                });

                const result = await asyncRender;

                this.assert.fileSnapshot(result, snapshotPath(this), snapshotOptions);
            });
        });
    });
}
