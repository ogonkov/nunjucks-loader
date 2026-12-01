# Package integration

Pack once, then test that tarball in CommonJS and ESM consumer
projects. The shared registry at `test/registry.ts` defines
fixtures, loader options, and optional render data for the Jest and consumer
suites. Paths are resolved against the
repository root for Jest and the consumer root for packed-package builds. Async
variants use `?async` in their case keys while compiling the same fixture file.
Webpack and Rspack build the shared `test/fixtures`
with both values of the loader's `esModule` option. The consumer
`assertions/loader.test.ts` and `assertions/assets.test.ts` run every original case
against both modes, including globals, extensions, filters, assets, Jinja syntax,
and compilation warnings.

Node's `this.assert.fileSnapshot()` compares rendered HTML directly with the files
under `expected/`. The snapshot path excludes the loader-mode suffix, so all
four variants share these files. Async renders are awaited before comparison.
Both bundler CLIs write
`dist/<bundler>/stats.json` for the dynamic-template warning assertions.

An explicit CI step copies the shared fixtures into each consumer’s `test/fixtures`. Their package manifest keeps the fixture JavaScript in CommonJS mode,
including inside the ESM consumer. The build then runs Webpack followed by `tsc`. Its `tsconfig.json` extends
shared settings and selects CommonJS or ES2022 modules. Tests are emitted to
`tests/**/*.test.js`, where the consumer's package type determines how Node loads
them. CommonJS uses emitted `require()` calls; ESM preserves `import` statements.
Webpack exports the template function directly in both loader modes. The package
import mapping `#dist/*` points at generated bundles under `dist/`; a single
`assertions/dist.d.ts` declaration describes their template function exports.

Run locally from the repository root:

```sh
npm pack
mkdir -p test/integration/consumers/cjs/test/fixtures test/integration/consumers/esm/test/fixtures
cp -R test/fixtures/. test/integration/consumers/cjs/test/fixtures/
cp -R test/fixtures/. test/integration/consumers/esm/test/fixtures/
cd test/integration/consumers/cjs
npm install --no-save --package-lock=false ../../../../simple-nunjucks-loader-3.2.0.tgz
npm run build:tests
npm run build
npm test
npm run build:rspack
NODE_OPTIONS=--conditions=rspack npm test
cd ../esm
npm install --no-save --package-lock=false ../../../../simple-nunjucks-loader-3.2.0.tgz
npm run build:tests
npm run build
npm test
npm run build:rspack
NODE_OPTIONS=--conditions=rspack npm test
```

Use the filename printed by `npm pack` if the package version changes. Packing
runs the existing `prepack` build. Each consumer installs the tarball directly,
without modifying its manifest or creating a lockfile.
Webpack reads each consumer’s local `test/fixtures`; assertions and expectations
are shared in place. Test scripts explicitly select the assertion suites so Node
does not discover copied fixture JavaScript as tests. Each consumer keeps its generated bundles under
`dist/`, compiled tests under `tests/`, and its dependencies under `node_modules/`; generated fixture copies are also ignored by Git.

CI uploads the tarball once, then runs explicit copy, install, build, and test steps for each
consumer in four jobs:
Windows/Ubuntu × Node 22/24. Each bundler keeps its own output in `dist/<bundler>/<mode>/`.
CI uploads both sets of builds for debugging. The Rspack test step sets `NODE_OPTIONS=--conditions=rspack` to select its
output. Jest runs source unit tests and the original integration
suites against the source loader, preserving coverage and Jest snapshots. Consumer
assertions run separately with Node’s test runner against the installed package.
