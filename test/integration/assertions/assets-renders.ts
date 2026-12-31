import assetDynamicCJS from '#dist/cjs/assetDynamic.cjs';
import assetDynamicAsCJS from '#dist/cjs/assetDynamicAs.cjs';
import assetDynamicPropertyLookupCJS from '#dist/cjs/assetDynamicPropertyLookup.cjs';
import assetDynamicTrailingSlashCJS from '#dist/cjs/assetDynamicTrailingSlash.cjs';
import assetEquivalentDynamicExpressionsCJS from '#dist/cjs/assetEquivalentDynamicExpressions.cjs';
import assetReferenceCollisionCJS from '#dist/cjs/assetReferenceCollision.cjs';
import assetRepeatedImageCJS from '#dist/cjs/assetRepeatedImage.cjs';
import assetStaticCJS from '#dist/cjs/assetStatic.cjs';
import assetStaticAsCJS from '#dist/cjs/assetStaticAs.cjs';
import assetVariablesCJS from '#dist/cjs/assetVariables.cjs';
import assetDynamicESM from '#dist/esm/assetDynamic.mjs';
import assetDynamicAsESM from '#dist/esm/assetDynamicAs.mjs';
import assetDynamicPropertyLookupESM from '#dist/esm/assetDynamicPropertyLookup.mjs';
import assetDynamicTrailingSlashESM from '#dist/esm/assetDynamicTrailingSlash.mjs';
import assetEquivalentDynamicExpressionsESM from '#dist/esm/assetEquivalentDynamicExpressions.mjs';
import assetReferenceCollisionESM from '#dist/esm/assetReferenceCollision.mjs';
import assetRepeatedImageESM from '#dist/esm/assetRepeatedImage.mjs';
import assetStaticESM from '#dist/esm/assetStatic.mjs';
import assetStaticAsESM from '#dist/esm/assetStaticAs.mjs';
import assetVariablesESM from '#dist/esm/assetVariables.mjs';

export const renders = {
    'fixtures/assets/repeated-image.njk': {cjs: assetRepeatedImageCJS, esm: assetRepeatedImageESM},
    'fixtures/assets/template.njk': {cjs: assetStaticCJS, esm: assetStaticESM},
    'fixtures/assets/template-as.njk': {cjs: assetStaticAsCJS, esm: assetStaticAsESM},
    'fixtures/assets/dynamic.njk': {cjs: assetDynamicCJS, esm: assetDynamicESM},
    'fixtures/assets/reference-collision.njk': {cjs: assetReferenceCollisionCJS, esm: assetReferenceCollisionESM},
    'fixtures/assets/equivalent-dynamic-expressions.njk': {cjs: assetEquivalentDynamicExpressionsCJS, esm: assetEquivalentDynamicExpressionsESM},
    'fixtures/assets/dynamic-property-lookup.njk': {cjs: assetDynamicPropertyLookupCJS, esm: assetDynamicPropertyLookupESM},
    'fixtures/assets/dynamic-trailing-slash.njk': {cjs: assetDynamicTrailingSlashCJS, esm: assetDynamicTrailingSlashESM},
    'fixtures/assets/dynamic-as.njk': {cjs: assetDynamicAsCJS, esm: assetDynamicAsESM},
    'fixtures/assets/dynamic-variable.njk': {cjs: assetVariablesCJS, esm: assetVariablesESM},
};
