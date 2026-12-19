# Contributing

This library is generated. Its source lives in Yorlet's API repository, under `sdks/node`, and a workflow there copies it into this repository as a pull request whenever it changes. A change made only here would be overwritten by the next sync, so pull requests here are reviewed and then ported over by hand. Issues are very welcome.

## How the code is laid out

| Part      | Where            | Written by                                                             |
| --------- | ---------------- | ---------------------------------------------------------------------- |
| Generated | `src/generated/` | The generator, from the API's OpenAPI spec. Never edit it              |
| Custom    | `src/custom/`    | Hand. Everything the spec can't describe, such as webhook verification |
| Core      | `src/core/`      | Hand. HTTP, retries, errors, pagination                                |

Custom code is type-checked against the generated types, so when the API renames or removes something, the build fails instead of the custom code silently doing nothing.

## Adding custom code

- **A namespace with no API operations**, such as `webhooks`, is a class in the custom folder. The generator mounts it on the client because it's listed in `extraResources` in the generator's SDK overrides.
- **An extra method on a top-level resource** goes in a subclass of the generated class, in `src/custom/<resource>.ts`. List the resource under `customResources.node` in the SDK overrides, and the client uses the subclass. Mark a method that replaces a generated one with `override`; `tsc` fails without it, so a method the API adds later can't be shadowed by accident.
- **Replacing a generated method** means marking the operation `custom: true` in the SDK overrides, so the generator leaves it out, and writing it in the subclass.

## Running the tests

`bun install && bun test`. The conformance cases in the test fixtures are shared by every language's library and signed by the API's own code, so webhook verification behaves the same everywhere.

## Releases

Releases are automatic. Each sync that changes the published package sets a new version and adds an entry to [CHANGELOG.md](CHANGELOG.md). Its pull request merges once CI passes, and the release workflow then publishes to npm with provenance and creates the GitHub release. A new API version is a breaking release: a major version, or a minor one while the library is `0.x`.
