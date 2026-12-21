# Changelog

## [3.3.0](https://github.com/ogonkov/nunjucks-loader/compare/v3.2.0...v3.3.0) (2026-12-21)


### Features

* add opt-in TypeScript types for .njk imports ([#214](https://github.com/ogonkov/nunjucks-loader/issues/214)) ([b4df85c](https://github.com/ogonkov/nunjucks-loader/commit/b4df85c88f8fa396a24f4b5f8d3c10cfb94f0205))
* **deps:** require Webpack 5.27.0 or later ([#212](https://github.com/ogonkov/nunjucks-loader/issues/212)) ([0a39529](https://github.com/ogonkov/nunjucks-loader/commit/0a39529d5c355893938fa938680aa674d45df6b2))


### Bug Fixes

* avoid a crash when a literal static asset path resolves to a synchronous function export ([b4df85c](https://github.com/ogonkov/nunjucks-loader/commit/b4df85c88f8fa396a24f4b5f8d3c10cfb94f0205))
* load default-wrapped CommonJS extensions and detect wrapped async filters ([637caa2](https://github.com/ogonkov/nunjucks-loader/commit/637caa2fa1887df0925c9572b68f8a3f71a79690))
* report invalid Nunjucks filters and extensions at build time ([637caa2](https://github.com/ogonkov/nunjucks-loader/commit/637caa2fa1887df0925c9572b68f8a3f71a79690))
