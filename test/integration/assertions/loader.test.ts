import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {describe, test} from 'node:test';

import {createTestRegistry} from '../../registry.js';

import {renders} from './loader-renders.js';
import {testRender} from './snapshot.js';
import type {BuildStats} from './types.js';

const {resolve} = createRequire(path.resolve('package.json'));
const registry = createTestRegistry(process.cwd());

for (const mode of ['cjs', 'esm'] as const) {
    function testTemplate(name: string, fixture: keyof typeof renders) {
        testRender(name, renders[fixture][mode], registry[fixture].renderData);
    }

    describe(`Simple compilation (${mode})`, function() {
        testTemplate('should compile single files', 'fixtures/single.njk');
        testTemplate('should compile templates with inheritance', 'fixtures/child.njk');
        testTemplate('should inherit from parent with super', 'fixtures/inheritance.njk');
        testTemplate('should compile templates with multiple includes', 'fixtures/multiple-same-includes.njk');
        testTemplate('should compile templates with filters', 'fixtures/builtin-filters.njk');
        testTemplate('should compile builtin tags', 'fixtures/builtin-tags.njk');
        testTemplate('should compile macro', 'fixtures/macro.njk');
        testTemplate('should install Jinja compat', 'fixtures/jinja-syntax.njk');
    });

    describe(`Advanced compilation (${mode})`, function() {
        testTemplate('should compile templates with non-relative paths', 'fixtures/django_project/app_example/templates/main/main.njk');

        testTemplate('should render dynamic template dependencies', 'fixtures/templates/dynamic.njk');
        testTemplate('should render a dynamic include with a property lookup', 'fixtures/templates/dynamic-property-lookup.njk');
        testTemplate('should render a macro imported with dynamic from import', 'fixtures/templates/dynamic-from-import.njk');
        testTemplate('should distinguish dynamic includes with overlapping paths', 'fixtures/templates/overlapping-dynamic-includes.njk');
        testTemplate('should distinguish a literal include from a dynamic reference with the same key', 'fixtures/templates/reference-collision.njk');
        testTemplate('should render distinct static includes with the same hash', 'fixtures/templates/static-include-collision.njk');

        test('should warn about dynamic templates by default', async function() {
            const stats: BuildStats = JSON.parse(await readFile(resolve('#dist/stats.json'), 'utf8'));
            const warnings = stats.children.find(child => child.name === `${mode}-warnings`)?.warnings;

            assert.ok(warnings?.some(warning => warning.message.includes(
                'Set features.dynamicTemplates to true to enable them. ' +
                'Skipping "test/fixtures/assets/ba" + name + ".njk".'
            )));
            assert.ok(warnings?.some(warning => warning.message.includes('Skipping "test/fixtures/" + macroName + "-macro.njk".')));
        });

        describe('globals', function() {
            testTemplate('should compile with given globals', 'fixtures/globals/base.njk');
            testTemplate('should compile globals in parent templates', 'fixtures/globals/child.njk');
            testTemplate('should compile multiple instances of same global', 'fixtures/globals/multiple.njk');
        });

        testTemplate('should compile wrapped addons', 'fixtures/addons/wrapped.njk');

        describe('extensions', function() {
            testTemplate('should compile custom tags', 'fixtures/extensions/base.njk');
            testTemplate('should compile custom tags from parent template', 'fixtures/extensions/child.njk');
            testTemplate('should compile multiple instances of same tag', 'fixtures/extensions/multiple.njk');
            testTemplate('should compile async extensions', 'fixtures/extensions/multiple.njk?async');
        });

        describe('filters', function() {
            testTemplate('should compile single filter instance', 'fixtures/filters/single.njk');
            testTemplate('should compile multiple instances of same filter', 'fixtures/filters/multiple.njk');
            testTemplate('should compile filters in inherited templates', 'fixtures/filters/children.njk');
            testTemplate('should compile async filters', 'fixtures/filters/children.njk?async');
            testTemplate('should compile async filters added by an extension preprocessor', 'fixtures/filters/preprocessed-async.njk');
        });
    });
}
