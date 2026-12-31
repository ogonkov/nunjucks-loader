import {isAbsolute, relative, resolve, sep} from 'path';

import {expect, it} from '@jest/globals';

import {AddonWrapper} from '../src/lib/addons-wrapper/AddonWrapper.js';
import {FilterWrapper} from '../src/lib/addons-wrapper/FilterWrapper.js';
import {ImportWrapper} from '../src/lib/import-wrapper/ImportWrapper.js';
import {getLoaderOutput} from '../src/lib/output/get-loader-output.js';
import {getTemplateImports} from '../src/lib/output/get-template-imports.js';

const loaderContext = {
    context: resolve(__dirname, '..'),
    utils: {
        contextify(context, request) {
            return isAbsolute(request) ? `./${relative(context, request).split(sep).join('/')}` : request;
        }
    }
};

function renderModule(imports, es) {
    return getLoaderOutput({
        templateImport: '"page.njk"',
        imports,
        defaultExport: es ? 'export default' : 'exports = module.exports =',
        precompiled: '__nunjucks_module_dependencies__.templates["page.njk"] = {path: "page.njk", module: {root() {}}};',
        envOptions: '{"autoescape":true}'
    });
}

it.each([
    {format: 'CommonJS', es: false},
    {format: 'ESM', es: true}
])('assembles a $format module with dependencies', async function({es}) {
    const dependencies = [
        {
            original: new ImportWrapper().addLiteral('base.njk'),
            resolved: new ImportWrapper().addLiteral('./templates/base.njk')
        },
        {
            original: new ImportWrapper().addLiteral('layout.njk'),
            resolved: new ImportWrapper().addLiteral('./templates/layout.njk')
        },
        {
            original: new ImportWrapper().addLiteral('partials/').addSymbol('name').addLiteral('.njk'),
            resolved: new ImportWrapper().addLiteral('./templates/partials/').addSymbol('name').addLiteral('.njk')
        }
    ];
    const assets = [
        {
            original: new ImportWrapper().addLiteral('logo.svg'),
            resolved: new ImportWrapper().addLiteral('./images/logo.svg')
        },
        {
            original: new ImportWrapper().addLiteral('icons/').addSymbol('name').addLiteral('.svg'),
            resolved: new ImportWrapper().addLiteral('./images/icons/').addSymbol('name').addLiteral('.svg')
        }
    ];

    const imports = await getTemplateImports(loaderContext, es, {
        dependencies,
        assets,
        globals: [new AddonWrapper({name: 'siteName', importPath: './globals/site-name.js', type: 'globals', es, loaderContext})],
        extensions: [new AddonWrapper({name: 'example', importPath: './extensions/example.js', type: 'extensions', es, loaderContext})],
        filters: ['foo-filter', 'foo-filter-async'].map(name => new FilterWrapper({
            name,
            importPath: resolve(loaderContext.context, 'test/fixtures/filters', `${name}.js`),
            es,
            loaderContext
        }))
    });

    expect(renderModule(imports, es)).toMatchSnapshot();
});

it('assembles a module without dependencies', async function() {
    const imports = await getTemplateImports(loaderContext, true, {
        dependencies: [], assets: [], globals: [], extensions: [], filters: []
    });

    expect(renderModule(imports, true)).toMatchSnapshot();
});
