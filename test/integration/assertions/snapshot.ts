import assert from 'node:assert/strict';
import path from 'node:path';
import type {TestContext} from 'node:test';

export const snapshotOptions = {
    serializers: [(html: unknown) => {
        assert.strictEqual(typeof html, 'string', 'Expected rendered HTML');
        return html;
    }]
};

export function snapshotPath(t: TestContext): string {
    const name = t.fullName
        .replace(/ \((?:cjs|esm)\)/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    return path.resolve('../../expected', `${name}.html`);
}
