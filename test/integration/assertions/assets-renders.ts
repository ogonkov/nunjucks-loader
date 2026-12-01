import assetDynamicCJS from '#dist/cjs/assetDynamic.cjs';
import assetDynamicAsCJS from '#dist/cjs/assetDynamicAs.cjs';
import assetDynamicTrailingSlashCJS from '#dist/cjs/assetDynamicTrailingSlash.cjs';
import assetStaticCJS from '#dist/cjs/assetStatic.cjs';
import assetStaticAsCJS from '#dist/cjs/assetStaticAs.cjs';
import assetVariablesCJS from '#dist/cjs/assetVariables.cjs';
import assetDynamicESM from '#dist/esm/assetDynamic.cjs';
import assetDynamicAsESM from '#dist/esm/assetDynamicAs.cjs';
import assetDynamicTrailingSlashESM from '#dist/esm/assetDynamicTrailingSlash.cjs';
import assetStaticESM from '#dist/esm/assetStatic.cjs';
import assetStaticAsESM from '#dist/esm/assetStaticAs.cjs';
import assetVariablesESM from '#dist/esm/assetVariables.cjs';

export const renders = {
    'fixtures/assets/template.njk': {cjs: assetStaticCJS, esm: assetStaticESM},
    'fixtures/assets/template-as.njk': {cjs: assetStaticAsCJS, esm: assetStaticAsESM},
    'fixtures/assets/dynamic.njk': {cjs: assetDynamicCJS, esm: assetDynamicESM},
    'fixtures/assets/dynamic-trailing-slash.njk': {cjs: assetDynamicTrailingSlashCJS, esm: assetDynamicTrailingSlashESM},
    'fixtures/assets/dynamic-as.njk': {cjs: assetDynamicAsCJS, esm: assetDynamicAsESM},
    'fixtures/assets/dynamic-variable.njk': {cjs: assetVariablesCJS, esm: assetVariablesESM},
};
