# Changelog

## [4.0.0-beta.1](https://github.com/ogonkov/nunjucks-loader/compare/v4.0.0-beta.0...v4.0.0-beta.1) (2026-12-07)


### Features

* support property lookups in dynamic template paths ([#196](https://github.com/ogonkov/nunjucks-loader/issues/196)) ([508e597](https://github.com/ogonkov/nunjucks-loader/commit/508e597039fa0c2bc29d06156cba4017f76f6007))


### Bug Fixes

* generate safe dynamic import parameter names ([#193](https://github.com/ogonkov/nunjucks-loader/issues/193)) ([508e597](https://github.com/ogonkov/nunjucks-loader/commit/508e597039fa0c2bc29d06156cba4017f76f6007))


### Miscellaneous Chores

* release 4.0.0-beta.1 ([5811e80](https://github.com/ogonkov/nunjucks-loader/commit/5811e807bd538bd76f5bbf61ff933a29cded8ece))

## [4.0.0-beta.0](https://github.com/ogonkov/nunjucks-loader/compare/v3.2.0...v4.0.0-beta.0) (2026-12-05)


### ⚠ BREAKING CHANGES

* Await the render result for templates with dynamic template dependencies. Configured filters and globals that share built-in Nunjucks names need unique names to take effect.
* Include file extensions in filter and extension file paths. For directory paths, specify the entry file explicitly.
* Require Node.js 22.17.0 or later. Dynamic paths no longer require the optional glob package.
* Require Webpack 5.27.0 or later within Webpack 5.

### Features

* add opt-in TypeScript types for .njk imports ([#175](https://github.com/ogonkov/nunjucks-loader/issues/175)) ([2379c66](https://github.com/ogonkov/nunjucks-loader/commit/2379c6619d9fc35ed42b4876229c488b41c72194))
* support dynamic paths in extends, include, import, and from import ([#187](https://github.com/ogonkov/nunjucks-loader/issues/187)) ([7c2c095](https://github.com/ogonkov/nunjucks-loader/commit/7c2c095386ab3db39fe395a9fdc25e00fb394678))


### Bug Fixes

* avoid a crash when a literal static asset path resolves to a synchronous function export ([2379c66](https://github.com/ogonkov/nunjucks-loader/commit/2379c6619d9fc35ed42b4876229c488b41c72194))


### Miscellaneous Chores

* raise the minimum supported Webpack version ([#173](https://github.com/ogonkov/nunjucks-loader/issues/173)) ([d58dd03](https://github.com/ogonkov/nunjucks-loader/commit/d58dd03dc9290e15ee4679c9dfff5325b3aff205))
* release 4.0.0-beta.0 ([34a6300](https://github.com/ogonkov/nunjucks-loader/commit/34a6300bf539850cde99da49c2a2bf8b8ad9d3ba))


### Code Refactoring

* publish as native ESM and load filters and extensions with native imports ([#182](https://github.com/ogonkov/nunjucks-loader/issues/182)) ([6e741fd](https://github.com/ogonkov/nunjucks-loader/commit/6e741fd36068203164ccf37426da08c7ed42f1e8))
* use Node.js built-in glob for dynamic paths ([#181](https://github.com/ogonkov/nunjucks-loader/issues/181)) ([181519f](https://github.com/ogonkov/nunjucks-loader/commit/181519f8656a10dad5f7394647677f8a725be139))
