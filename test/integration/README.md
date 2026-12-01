# Package integration tests

## Run locally

From the repository root, use Node 24.11 or later and a Bash-compatible shell.
Install the root dependencies, then pack the loader and test it in both consumers.

```sh
(
  set -e
  npm install
  npm pack
  tarball="$PWD/simple-nunjucks-loader-3.2.0.tgz"

  for consumer in cjs esm; do
    (
      cd "test/integration/consumers/$consumer"
      mkdir -p test/fixtures
      cp -R ../../../fixtures/. test/fixtures/
      npm install --no-save --package-lock=false "$tarball"
      npm run build:tests
      npm run build
      npm test
      npm run build:rspack
      NODE_OPTIONS=--conditions=rspack npm test
    )
  done
)
```

Use the filename printed by `npm pack` if the version differs. To test on Node
22, switch to Node 22.17 or later after packing and before running the consumer
commands.

## Debug a CI failure

Open the **Package integration** workflow run and select the failing OS and Node
job. Check the CommonJS or ESM consumer step for build and test logs. Download the
job's `consumer-builds-*` artifact to inspect bundles in `dist/<bundler>/<mode>/`
and compilation stats in `dist/<bundler>/stats.json`.

## Add a test case

Add the template under `test/fixtures/` and register it in `test/registry.ts` with
its loader options and any render data. Add the bundle to the matching
`assertions/*-renders.ts` map and add assertions to the Jest and consumer suites.
Store the expected HTML in `expected/` and keep the Jest snapshot in sync. Both
bundlers and consumer module formats use the same expected HTML.
