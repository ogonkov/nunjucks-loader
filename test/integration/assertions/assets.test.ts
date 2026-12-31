import {describe} from 'node:test';

import {renders} from './assets-renders.js';
import {testRender} from './snapshot.js';

for (const mode of ['cjs', 'esm'] as const) {
    describe(`Assets (${mode})`, function() {
        testRender('should load static assets', renders['fixtures/assets/template.njk'][mode]);
        testRender('should render the same image twice', renders['fixtures/assets/repeated-image.njk'][mode]);
        testRender('should load exported static assets', renders['fixtures/assets/template-as.njk'][mode]);
        testRender('should load dynamic assets', renders['fixtures/assets/dynamic.njk'][mode]);
        testRender('should distinguish a literal asset from a dynamic reference with the same key', renders['fixtures/assets/reference-collision.njk'][mode]);
        testRender('should render equivalent dynamic asset expressions', renders['fixtures/assets/equivalent-dynamic-expressions.njk'][mode]);
        testRender('should load dynamic assets with property lookups', renders['fixtures/assets/dynamic-property-lookup.njk'][mode]);
        testRender('should load dynamic assets with trailing slashes', renders['fixtures/assets/dynamic-trailing-slash.njk'][mode]);
        testRender('should load exported dynamic assets', renders['fixtures/assets/dynamic-as.njk'][mode]);
        testRender('should load variables', renders['fixtures/assets/dynamic-variable.njk'][mode]);
    });
}
