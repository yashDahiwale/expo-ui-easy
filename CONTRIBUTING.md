# Contributing to Expo UI Easy

Thank you for helping improve Expo UI Easy. Please open an issue for significant API or architecture changes before
starting implementation so maintainers and contributors can agree on the approach.

## Development setup

Use the Node.js version in [`.nvmrc`](.nvmrc), then install the workspace dependencies:

```bash
npm install
```

Run the relevant checks before opening a pull request:

```bash
npm run generate:check -w expo-ui-easy
npm run typecheck
npm test
npm run build
npm run verify-package -w expo-ui-easy
npm run typecheck:examples -w expo-ui-easy-docs
npm run build -w expo-ui-easy-docs
```

If your change affects the Android example, also validate it on a development build:

```bash
npx expo run:android -w example
```

## Component changes

Generated wrappers are declared in
[`packages/expo-ui-easy/manifest/components.json`](packages/expo-ui-easy/manifest/components.json). Edit the manifest
and run `npm run generate` from the repository root. Do not edit generated component output by hand.

Hand-written components live in `packages/expo-ui-easy/src/android/components`. Keep Expo UI's API as the source of
truth and add React Native aliases only where both ecosystems expose the same concept.

## Documentation

Documentation lives in [`docs/content/docs`](docs/content/docs). Generated component pages come from the package
manifest and must not be edited directly. Add or update examples in [`docs/examples`](docs/examples) and run
`npm run typecheck:examples -w expo-ui-easy-docs`.

## Versioning and releases

Add a Changeset for every user-visible package change:

```bash
npm run changeset
```

Choose the semantic version bump based on the public API impact and describe the change for package consumers.
Changes to private docs, examples or CI do not need a Changeset. The release workflow creates version updates and
publishes the package after required checks pass.

## Pull requests

- Keep changes focused and avoid unrelated formatting or refactors.
- Add or update tests for behavior you introduce or fix.
- Update public documentation when the user-facing API or compatibility policy changes.
- Preserve the npm package identifier `expo-ui-easy` and reserve the display name **Expo UI Easy** for public-facing
  titles and prose.
- Include validation steps and screenshots for visible example-app or documentation changes.
