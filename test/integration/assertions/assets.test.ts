import {renders} from './assets-renders.js';
import {describe, test, it} from './node-testing.js';
import {snapshotOptions, snapshotPath} from './snapshot.js';

for (const [mode, compiler] of renders) {
    const loaderOptions = {
        esModule: mode === 'esm'
    };

    describe(`Assets (${mode})`, function() {
        test('should load static assets', async function() {
            const output = await compiler('fixtures/assets/template.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load exported static assets', async function() {
            const output = await compiler('fixtures/assets/template-as.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load dynamic assets', async function() {
            const output = await compiler('fixtures/assets/dynamic.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load dynamic assets with trailing slashes', async function() {
            const output = await compiler('fixtures/assets/dynamic-trailing-slash.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load exported dynamic assets', async function() {
            const output = await compiler('fixtures/assets/dynamic-as.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        it('should load variables', async function() {
            const output = await compiler('fixtures/assets/dynamic-variable.njk', loaderOptions);

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });
    });
}
