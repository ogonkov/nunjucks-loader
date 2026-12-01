import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import path from 'node:path';
import {test} from 'node:test';

import {snapshotOptions, snapshotPath} from './snapshot.js';

const load = createRequire(path.resolve('package.json'));

for (const suite of ['assets', 'loader']) {
    const snapshots: Record<string, string> = load(`../../../__snapshots__/${suite}.test.ts.snap`);

    for (const [key, value] of Object.entries(snapshots)) {
        test(key.replace(/ 1$/, ''), t => {
            // Jest wraps multiline strings and escapes quotes and backslashes.
            const serialized = value.replace(/^\n|\n$/g, '');
            assert.match(serialized, /^"[\s\S]*"$/);
            const html = serialized.slice(1, -1).replace(/\\(["\\])/g, '$1');
            t.assert.fileSnapshot(html, snapshotPath(t), snapshotOptions);
        });
    }
}
