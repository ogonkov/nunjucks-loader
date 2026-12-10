# Changelog

## [4.0.0](https://github.com/ogonkov/nunjucks-loader/compare/v3.2.0...v4.0.0) (2026-12-10)


### ⚠ BREAKING CHANGES

* Await the render result for templates with dynamic template dependencies. Configured filters and globals that share built-in Nunjucks names need unique names to take effect.
* Include file extensions in filter and extension file paths. For directory paths, specify the entry file explicitly.
* Require Node.js 22.17.0 or later. Dynamic paths no longer require the optional glob package.
* Require Webpack 5.27.0 or later within Webpack 5.

### Features

* add opt-in TypeScript types for .njk imports ([#175](https://github.com/ogonkov/nunjucks-loader/issues/175)) ([2379c66](https://github.com/ogonkov/nunjucks-loader/commit/2379c6619d9fc35ed42b4876229c488b41c72194))
* support dynamic paths in extends, include, import, and from import ([#187](https://github.com/ogonkov/nunjucks-loader/issues/187)) ([7c2c095](https://github.com/ogonkov/nunjucks-loader/commit/7c2c095386ab3db39fe395a9fdc25e00fb394678))
* support property lookups in dynamic template paths ([#196](https://github.com/ogonkov/nunjucks-loader/issues/196)) ([60fa9ed](https://github.com/ogonkov/nunjucks-loader/commit/60fa9eda65598a3231831f4f8f52208b654856ef))


### Bug Fixes

* avoid a crash when a literal static asset path resolves to a synchronous function export ([2379c66](https://github.com/ogonkov/nunjucks-loader/commit/2379c6619d9fc35ed42b4876229c488b41c72194))
* generate safe dynamic import parameter names ([#193](https://github.com/ogonkov/nunjucks-loader/issues/193)) ([4285bdf](https://github.com/ogonkov/nunjucks-loader/commit/4285bdff2023044d10506ee029d26bbbbe7e1df0))
* preserve dynamic asset imports when literal paths collide ([bfe1896](https://github.com/ogonkov/nunjucks-loader/commit/bfe189639e3b0bcc8eaff21278acfc90591bd6cc))


### Miscellaneous Chores

* raise the minimum supported Webpack version ([#173](https://github.com/ogonkov/nunjucks-loader/issues/173)) ([d58dd03](https://github.com/ogonkov/nunjucks-loader/commit/d58dd03dc9290e15ee4679c9dfff5325b3aff205))


### Code Refactoring

* publish as native ESM and load filters and extensions with native imports ([#182](https://github.com/ogonkov/nunjucks-loader/issues/182)) ([6e741fd](https://github.com/ogonkov/nunjucks-loader/commit/6e741fd36068203164ccf37426da08c7ed42f1e8))
* use Node.js built-in glob for dynamic paths ([#181](https://github.com/ogonkov/nunjucks-loader/issues/181)) ([181519f](https://github.com/ogonkov/nunjucks-loader/commit/181519f8656a10dad5f7394647677f8a725be139))
