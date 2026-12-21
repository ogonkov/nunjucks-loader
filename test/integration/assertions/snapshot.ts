import assert from 'node:assert/strict';
import path from 'node:path';
import {test, type TestContext} from 'node:test';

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

export function testRender(
    name: string,
    render: (data?: Record<string, unknown>) => string | Promise<string>,
    data?: Record<string, unknown>
) {
    test(name, async t => {
        t.assert.fileSnapshot(await render(data), snapshotPath(t), snapshotOptions);
    });
}
