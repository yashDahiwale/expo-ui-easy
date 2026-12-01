# Expo UI Easy

[![npm version](https://img.shields.io/npm/v/expo-ui-easy.svg)](https://www.npmjs.com/package/expo-ui-easy)
[![npm downloads](https://img.shields.io/npm/dm/expo-ui-easy.svg)](https://www.npmjs.com/package/expo-ui-easy)
[![CI](https://github.com/yashDahiwale/expo-ui-easy/actions/workflows/ci.yml/badge.svg)](https://github.com/yashDahiwale/expo-ui-easy/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Typed React Native components backed by
[Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/)'s Jetpack Compose primitives. Expo UI
component and prop names remain the source of truth; familiar React Native names are used for props the platforms
share, including `onPress`, `disabled`, `onValueChange`, `style`, `testID` and `onChangeText`.

Expo UI Easy currently supports **Expo SDK 58 on Android**. A development build is required for native components
that are newer than the copy bundled with Expo Go.

## Install

```bash
npx expo install expo-ui-easy @expo/ui
```

```tsx
import { Button, Host, Switch, Text } from 'expo-ui-easy';

<Host matchContents>
  <Text>Notifications</Text>
  <Switch value={enabled} onValueChange={setEnabled} />
  <Button onPress={save}>Save</Button>
</Host>;
```

See the [documentation](docs/content/docs/index.mdx), the published
[package README](packages/expo-ui-easy/README.md), or the [example app](example) for the complete component catalog,
API conventions, compatibility policy and performance guidance.

## Repository layout

| Path | Purpose |
| --- | --- |
| [`packages/expo-ui-easy`](packages/expo-ui-easy) | Publishable npm package |
| [`example`](example) | Expo preview app and performance stress test |
| [`docs`](docs) | Next.js and Fumadocs documentation site |
| [`e2e`](e2e) | Maestro device flows and Android benchmarks |
| [`.github/workflows`](.github/workflows) | CI, release and drift workflows |

## Development

```bash
npm install
npm run typecheck && npm test && npm run build
npm run docs               # documentation site on http://localhost:3000
npm run example            # needs a development build: npx expo run:android -w example once
```

The example resolves the `expo-ui-easy` import to the package source through its Metro config, so package edits hot
reload. Before submitting a change, run the package verification and docs checks as well:

```bash
npm run verify-package -w expo-ui-easy
npm run typecheck:examples -w expo-ui-easy-docs
npm run build -w expo-ui-easy-docs
```

## Releases and compatibility

User-visible package changes use [Changesets](https://github.com/changesets/changesets). Run `npm run changeset`,
select the appropriate semantic version bump and describe the impact. The release workflow versions and publishes
the package, while CI validates the oldest and newest supported `@expo/ui` 58.x releases.

See [Compatibility](docs/content/docs/concepts/compatibility.mdx) for the support policy and
[Contributing](CONTRIBUTING.md) for the development and release process.

## Contributing and support

Bug reports and feature proposals are welcome through
[GitHub Issues](https://github.com/yashDahiwale/expo-ui-easy/issues). Please review
[CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and use the
[Security Policy](SECURITY.md) for potential vulnerabilities.

## License

Expo UI Easy is available under the [MIT License](LICENSE).
