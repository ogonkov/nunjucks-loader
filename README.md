[![npm package][npm-image]][npm-url] 
[![Coverage Status][coverage-image]][coverage-url] 
[![node][node]][node-url] 
[![Build Status][build-image]][build-url] 

# Nunjucks templates loader for Webpack

This Webpack loader compiles [Nunjucks][nunjucks-github] templates.
[`html-webpack-plugin`][html-webpack-plugin-github] compatible. 

> For Webpack 4 support use loader 2.x version

## Install

Requires Node.js 10.13.0 or later, Webpack `^5.27.0`, and Nunjucks `^3.0.0`.

```bash
npm install --save-dev simple-nunjucks-loader
```

If you use neither [dynamic assets](#dynamic-assets) nor
[dynamic template dependencies](#featuresdynamictemplates), you can skip the
optional `glob` dependency:

```bash
npm install --no-optional --save-dev simple-nunjucks-loader
```

## Usage

This loader will [precompile][nunjucks-docs-precompiling]
Nunjucks templates. It also includes Nunjunks (slim) runtime for browser.

Add loader to your `webpack` config as follows:

**webpack.config.js**
```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [
                    {
                        loader: 'simple-nunjucks-loader',
                        options: {}
                    }
                ]
            }
        ]
    }
};
```

**template.njk**
```nunjucks
<p>Hello, {{ username }}!</p>
```

**index.js**
```js
import template from './template.njk'

document.body.innerHTML = template({
  username: 'Mike'
})
```

Bundling of `index.js` above will render paragraph with text "Hello, Mike!" to
the page.

[More examples](https://ogonkov.github.io/nunjucks-loader/#examples) on loader
site.

### TypeScript

For typed `.njk` imports, add `simple-nunjucks-loader/types` to
`compilerOptions.types`, keeping any existing entries:

**tsconfig.json**
```json
{
  "compilerOptions": {
    "types": ["simple-nunjucks-loader/types"]
  }
}
```

Imported templates accept an optional context object and return `string` for
synchronous rendering or `Promise<string | null>` for asynchronous rendering.

## How it works
By default Nunjunks bundle all precompiled templates to
`window.nunjucksPrecompiled`, then loads them via custom loader from this
global object. If precompiled template reference some other template file,
it is loaded from disk (in NodeJS environment), or fetched via `XMLHttpRequest`
from internet and precompile downloaded template in runtime.

Both are not webpack-way for projects bundling.

This loader got template source, parse it with Nunjucks parser, to get AST of
template. This AST is iterated to get info on imported templates, used filters
and extensions.

Next step is precompile template, to make it faster. Loader injects own wrapper
to avoid default behaviour with creating global `window.nunjucksPrecompiled`.

One final step is gather all parts together. Loader is inserts imports of
templates, filters and extensions that somehow noted in template, this will make
Webpack to rebuild template only when one of essential part is changed.

Then loader expose module that will create separate environment with only
required filters and extensions. This module is what you invoke to get your
template rendered.

### Assets support

Loader add own `{% static %}` tag, for loading assets, and track their change.

Signature is same to `static` tag from Django.

**template.njk**

```nunjucks
<img alt="" src="{% static 'image.jpg' %}" />
```

See [more examples](https://ogonkov.github.io/nunjucks-loader/examples/assets/)
of setup and using assets in loader.

### Asynchronous support

Templates that use async tags, filters, or extensions, including the
`{% static %}` tag, return a promise. The same applies to templates with
dynamic references such as `{% include 'partials/' + name + '.njk' %}` when
[`features.dynamicTemplates`](#featuresdynamictemplates) is enabled.

In an async function, use `await` to handle either synchronous or asynchronous
rendering.

```js
const html = await template(context);
```

## Options

The loader accepts the options listed below and passes the supported
[Nunjucks options][nunjucks-docs-configure] to the Nunjucks environment.
Options such as `watch`, `noCache`, `web`, and `express` are unsupported.
Webpack watches template dependencies.

|Name|Type|Default|Description|
|:--:|:--:|:-----:|:----------|
|**[`jinjaCompat`](#jinjacompat)**|`{Boolean}`|`false`|Install Jinja syntax support in bundle|
|**[`searchPaths`](#searchpaths)**|`{String}` or `{Array.<string>}`|`.`|One or more paths to resolve templates paths|
|**[`assetsPaths`](#assetspaths)**|`{String}` or `{Array.<string>}`|`.`|Paths to resolve static assets. Works like [`STATICFILES_DIRS`][django-settings-staticfiles-dirs].|
|**[`globals`](#globals)**|`Object.<string, string>`|`{}`|Map global function to corresponding module|
|**[`extensions`](#extensions)**|`Object.<string, string>`|`{}`|Map extension to corresponding module|
|**[`filters`](#filters)**|`Object.<string, string>`|`{}`|Map filters to corresponding module|
|**[`features.checkAddons`](#featurescheckaddons)**|`{Boolean}`|`true`|Keep existing global, extension, and filter registrations|
|**[`features.dynamicTemplates`](#featuresdynamictemplates)**|`{Boolean}`|`false`|Enable dynamic template dependencies|
|**`esModule`**|`{Boolean}`|`false`|Generate an ES module instead of a CommonJS module|
|<!-- Add custom options above -->**`autoescape`**|`{Boolean}`|`true`|See [Nunjucks options][nunjucks-docs-configure] for description of options below|
|**`throwOnUndefined`**|`{Boolean}`|`false`||
|**`trimBlocks`**|`{Boolean}`|`false`||
|**`lstripBlocks`**|`{Boolean}`|`false`||
|**`tags`**|`{Object.<string, string>}`|Default Jinja tags config|Override tags syntax|
|**`dev`**|`{Boolean}`|`true` for development and `false` for production mode|Undocumented Nunjucks option, that will make stacktraces more useful|

`tags` default to:
```
{
    blockStart: '{%',
    blockEnd: '%}',
    variableStart: '{{',
    variableEnd: '}}',
    commentStart: '{#',
    commentEnd: '#}'
}
```

### jinjaCompat

Installs Jinja syntax. This option install it for whole bundle.

### features.checkAddons

At render time, the loader defaults to keeping any global, extension, or filter
that Nunjucks has already registered under the same name. Set
`features: {checkAddons: false}` to let addons replace existing registrations,
including Nunjucks built-ins.

### features.dynamicTemplates

Set `features: {dynamicTemplates: true}` in the loader options to enable
dynamic paths in `{% include %}`, `{% extends %}`, `{% import %}`, and
`{% from ... import %}`. For example, `{% include "partials/" + name + ".njk" %}`
loads the matching template at render time. A renderer with a dynamic template
dependency returns a `Promise`. Build-time path matching requires the optional
`glob` dependency.

### searchPaths

Loader is searching for full template relative to given string(s) from
`searchPaths` option (or project root, if no paths given).

Path to file couldn't be outside of folders above.

**webpack.config.js**
```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [{
                    loader: 'simple-nunjucks-loader',
                    options: {
                        searchPaths: [
                            'django_app_a/templates',
                            'django_app_b/templates'
                        ]
                    }
                }]
            }
        ]
    }
};
```

### assetsPaths

List of paths where loader should search for assets.

```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [{
                    loader: 'simple-nunjucks-loader',
                    options: {
                        assetsPaths: [
                            'django_app_a/static',
                            'django_app_b/static'
                        ]
                    }
                }]
            }
        ]
    }
};
```

### globals

Set global function and import path, that should return function to use.
It the same function that [`env.addGlobal`][nunjucks-docs-addglobal] using.

**webpack.config.js**
```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [{
                    loader: 'simple-nunjucks-loader',
                    options: {
                        globals: {
                            _: 'lodash',
                            globalFn: path.join(__dirname, 'global-fn.js')
                        }
                    }
                }]
            }
        ]
    }
};
```

**global-fn.js**
```js
module.exports = function globalFn(foo, bar) {
    return `Do anything with ${foo} and ${bar}`;
};
```

### extensions

Set map of extensions that would be imported before each template render.
Extension should return instance, that would be added via
[`env.addExtension`][nunjucks-docs-addextension].
The loaded value is validated as an object with a `parse` method and a `tags`
array containing at least one string. Invalid values cause a `TypeError`.

**webpack.config.js**
```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [{
                    loader: 'simple-nunjucks-loader',
                    options: {
                        extensions: {
                            CustomExtension: path.join(__dirname, 'extension.js')
                        }
                    }
                }]
            }
        ]
    }
};
```

> For ES module extensions, see [Node.js support for loading ESM with
> `require()`][node-require-esm].

**extension.js**
```js
class CustomExtension {
    constructor() {
        this.tags = ['noop'];
    }

    parse(parser, nodes) {
        const tag = parser.nextToken();
        parser.advanceAfterBlockEnd(tag.value);
        return new nodes.CallExtension(this, 'run');
    }

    run() {
        return '';
    }
}

module.exports = new CustomExtension();
```

Use `{% noop %}` in a template. The tag renders an empty string.

Loader trying to guess which extensions are really used, and keep only required
imports.

### filters

Map of filters, that would be imported before each template render.
Filter should return instance, that would be added via
[`env.addFilter`][nunjucks-docs-addfilter].
The loaded value is validated as a function. Invalid values cause a `TypeError`.

**webpack.config.js**

```js
module.exports = {
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: [{
                    loader: 'simple-nunjucks-loader',
                    options: {
                        filters: {
                            filter: path.join(__dirname, 'filter.js')
                        }
                    }
                }]
            }
        ]
    }
};
```

> For ES module filters, see [Node.js support for loading ESM with
> `require()`][node-require-esm].

**filter.js**

```js
module.exports = function filter(val, param) {
    return `${val + param}`;
};
```

**template.njk**

```nunjucks
{{ foo_var | filter(3) }}
```

Nunjucks is not aware that filter is asynchronous when parse template to AST. 
Because of that, you should mark filter as async. To do that, filter module
should export `async` flag:

**async-filter.js**

```js
function asyncFilter(val, param, callback) {
    setTimeout(function() {
        callback(null, val + param);
    }, 1000);
}

asyncFilter.async = true;

module.exports = asyncFilter;
```

[nunjucks-github]:https://github.com/mozilla/nunjucks
[html-webpack-plugin-github]:https://github.com/jantimon/html-webpack-plugin
[nunjucks-docs-precompiling]:https://mozilla.github.io/nunjucks/api.html#precompiling
[nunjucks-docs-configure]:https://mozilla.github.io/nunjucks/api.html#configure
[nunjucks-docs-addglobal]:https://mozilla.github.io/nunjucks/api.html#addglobal
[nunjucks-docs-addextension]:https://mozilla.github.io/nunjucks/api.html#addextension
[nunjucks-docs-addfilter]:https://mozilla.github.io/nunjucks/api.html#addfilter
[node-require-esm]: https://nodejs.org/api/modules.html#loading-ecmascript-modules-using-require
[django-settings-staticfiles-dirs]: https://docs.djangoproject.com/en/5.2/ref/settings/#std:setting-STATICFILES_DIRS

[npm-image]:https://img.shields.io/npm/v/simple-nunjucks-loader.svg
[npm-url]:http://npmjs.org/package/simple-nunjucks-loader
[coverage-image]:https://coveralls.io/repos/github/ogonkov/nunjucks-loader/badge.svg?branch=trunk-v3
[coverage-url]:https://coveralls.io/github/ogonkov/nunjucks-loader?branch=trunk-v3
[node]: https://img.shields.io/node/v/simple-nunjucks-loader/maintenance-v3.svg
[node-url]: https://nodejs.org
[build-image]:https://github.com/ogonkov/nunjucks-loader/actions/workflows/tests.yml/badge.svg?branch=trunk-v3
[build-url]:https://github.com/ogonkov/nunjucks-loader/actions?query=branch%3Atrunk-v3+workflow%3ATests
