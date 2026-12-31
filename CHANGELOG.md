# Changelog

## [3.3.0](https://github.com/ogonkov/nunjucks-loader/compare/v3.2.0...v3.3.0) (2026-12-31)


### Features

* add `features.checkAddons` to keep existing addon registrations by default (set it to `false` to allow overrides) ([15ee259](https://github.com/ogonkov/nunjucks-loader/commit/15ee25988373604aca8081d92380800be2e7a1ce))
* add opt-in TypeScript types for .njk imports ([#214](https://github.com/ogonkov/nunjucks-loader/issues/214)) ([b4df85c](https://github.com/ogonkov/nunjucks-loader/commit/b4df85c88f8fa396a24f4b5f8d3c10cfb94f0205))
* **deps:** require Webpack 5.27.0 or later ([#212](https://github.com/ogonkov/nunjucks-loader/issues/212)) ([0a39529](https://github.com/ogonkov/nunjucks-loader/commit/0a39529d5c355893938fa938680aa674d45df6b2))
* support async dynamic template dependencies with `features.dynamicTemplates: true` (off by default) ([15ee259](https://github.com/ogonkov/nunjucks-loader/commit/15ee25988373604aca8081d92380800be2e7a1ce))
* support property lookups in dynamic template paths ([#225](https://github.com/ogonkov/nunjucks-loader/issues/225)) ([1bf6458](https://github.com/ogonkov/nunjucks-loader/commit/1bf64582931662539e2ba39ec3a64ec9c42ee11f))
* use explicit .js extensions in internal module paths ([061e77f](https://github.com/ogonkov/nunjucks-loader/commit/061e77ffbbe42b7e3ad0a105a48a0daab0b0e2e3))


### Bug Fixes

* avoid a crash when a literal static asset path resolves to a synchronous function export ([b4df85c](https://github.com/ogonkov/nunjucks-loader/commit/b4df85c88f8fa396a24f4b5f8d3c10cfb94f0205))
* generate safe dynamic import parameter names ([#224](https://github.com/ogonkov/nunjucks-loader/issues/224)) ([935a61b](https://github.com/ogonkov/nunjucks-loader/commit/935a61bccaacf7dd7b1cf0d738655cec4d9b8870))
* load default-wrapped CommonJS extensions and detect wrapped async filters ([637caa2](https://github.com/ogonkov/nunjucks-loader/commit/637caa2fa1887df0925c9572b68f8a3f71a79690))
* preserve dynamic asset imports when literal paths collide ([6c18436](https://github.com/ogonkov/nunjucks-loader/commit/6c184362929c5ca42e9f616a37f2c94e7c41ed18))
* report invalid Nunjucks filters and extensions at build time ([637caa2](https://github.com/ogonkov/nunjucks-loader/commit/637caa2fa1887df0925c9572b68f8a3f71a79690))
