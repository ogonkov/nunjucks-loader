import {expect, it} from '@jest/globals';
import Ajv from 'ajv';

import schema from './schema.json';

const validate = new Ajv({allowUnionTypes: true}).compile(schema);

it('keeps null array items and addon paths invalid', function() {
    expect(validate({searchPaths: [null]})).toBe(false);
    expect(validate({assetsPaths: [null]})).toBe(false);
    expect(validate({filters: {example: null}})).toBe(false);
});
