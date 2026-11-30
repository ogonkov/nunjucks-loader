import {renders} from './assets-renders.js';
import {describe, test, it} from './node-testing.js';
import {snapshotOptions, snapshotPath} from './snapshot.js';

for (const [mode, templates] of renders) {
    describe(`Assets (${mode})`, function() {
        test('should load static assets', async function() {
            const output = templates['fixtures/assets/template.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load exported static assets', async function() {
            const output = templates['fixtures/assets/template-as.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load dynamic assets', async function() {
            const output = templates['fixtures/assets/dynamic.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load dynamic assets with trailing slashes', async function() {
            const output = templates['fixtures/assets/dynamic-trailing-slash.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        test('should load exported dynamic assets', async function() {
            const output = templates['fixtures/assets/dynamic-as.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });

        it('should load variables', async function() {
            const output = templates['fixtures/assets/dynamic-variable.njk'];

            this.assert.fileSnapshot(await output(), snapshotPath(this), snapshotOptions);
        });
    });
}
