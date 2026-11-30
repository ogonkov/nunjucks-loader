import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';

import {renders} from './loader-renders.js';
import {describe, test} from './node-testing.js';
import {snapshotOptions, snapshotPath} from './snapshot.js';
import type {BuildStats} from './types.js';

const {resolve} = createRequire(path.resolve('package.json'));

for (const [mode, templates] of renders) {
    describe(`Simple compilation (${mode})`, function() {
        test('should compile single files', function() {
            const output = templates['fixtures/single.njk'];

            this.assert.fileSnapshot(output({
                title: 'App',
                href: 'https://example.com'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with inheritance', function() {
            const output = templates['fixtures/child.njk'];

            this.assert.fileSnapshot(output({
                parent_link: 'https://example.com/1',
                child_link: 'https://example.com/2'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should inherit from parent with super', function() {
            const output = templates['fixtures/inheritance.njk'];

            this.assert.fileSnapshot(output({
                name: 'Joe'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with multiple includes', function() {
            const output = templates['fixtures/multiple-same-includes.njk'];

            this.assert.fileSnapshot(output({
                parent_link: 'https://example.com/parent',
                text: 'Button'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile templates with filters', function() {
            const output = templates['fixtures/builtin-filters.njk'];

            this.assert.fileSnapshot(output({
                text: 'nunjucks foolter'
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile builtin tags', function() {
            const output = templates['fixtures/builtin-tags.njk'];

            this.assert.fileSnapshot(output({
                tired: true
            }), snapshotPath(this), snapshotOptions);
        });

        test('should compile macro', function() {
            const output = templates['fixtures/macro.njk'];

            this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
        });

        test('should install Jinja compat', function() {
            const output = templates['fixtures/jinja-syntax.njk'];

            this.assert.fileSnapshot(output({}), snapshotPath(this), snapshotOptions);
        })
    });

    describe(`Advanced compilation (${mode})`, function() {
        test('should compile templates with non-relative paths', function() {
            const output = templates['fixtures/django_project/app_example/templates/main/main.njk'];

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
                const output = templates['fixtures/globals/base.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile globals in parent templates', function() {
                const output = templates['fixtures/globals/child.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same global', function() {
                const output = templates['fixtures/globals/multiple.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            })
        });

        describe('extensions', function() {
            test('should compile custom tags', function() {
                const output = templates['fixtures/extensions/base.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile custom tags from parent template', function() {
                const output = templates['fixtures/extensions/child.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same tag', function() {
                const output = templates['fixtures/extensions/multiple.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile async extensions', async function() {
                const output = templates['fixtures/extensions/multiple.njk?async'];

                this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
            });
        });

        describe('filters', function() {
            test('should compile single filter instance', function() {
                const output = templates['fixtures/filters/single.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile multiple instances of same filter', function() {
                const output = templates['fixtures/filters/multiple.njk'];

                this.assert.fileSnapshot(output(), snapshotPath(this), snapshotOptions);
            });

            test('should compile filters in inherited templates', function() {
                const output = templates['fixtures/filters/children.njk'];

                this.assert.fileSnapshot(output({
                    title: 'Foobar',
                    foo_var: 42
                }), snapshotPath(this), snapshotOptions);
            });

            test('should compile async filters', async function() {
                const output = templates['fixtures/filters/children.njk?async'];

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
