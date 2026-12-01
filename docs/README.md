# Expo UI Easy documentation

The public Expo UI Easy website, built with Next.js and [Fumadocs](https://fumadocs.dev). It includes generated
component references, type-checked examples, a sitemap, `robots.txt`, `llms.txt`, per-page Open Graph images and
canonical URLs.

```bash
npm run dev -w expo-ui-easy-docs       # http://localhost:3000
npm run build -w expo-ui-easy-docs     # production build
```

For Vercel, keep the repository root as the project root and use `npm run build -w expo-ui-easy-docs` as the build
command. If the Vercel Root Directory is set to `docs`, select "Include files outside the root directory" so the
generator can read the package manifest and source.

Set the production URL **at build time**. It feeds canonical URLs, the sitemap and Open Graph tags:

```bash
NEXT_PUBLIC_SITE_URL=https://docs.example.com npm run build -w expo-ui-easy-docs
```

Builds without `NEXT_PUBLIC_SITE_URL` use `http://localhost:3000`, which is intended for local development and CI
validation only. Before deploying publicly, set `DOCS_SITE_URL` in the repository's GitHub Actions variables.

Repository links come from `gitConfig` in [`lib/shared.ts`](lib/shared.ts).

## What is generated, what is written

| Path | Source |
| --- | --- |
| `content/docs/*.mdx`, `concepts/`, `guides/` | written by hand |
| `content/docs/components/**` | **generated** from `packages/expo-ui-easy/manifest/components.json` |
| `generated/props.json` | **generated** from the package's real TypeScript types |
| `examples/<Name>.tsx` | written by hand, embedded in the matching component page |

`npm run generate -w expo-ui-easy-docs` regenerates the component pages (`dev` and `build` run it first). It adds a page
for every manifest entry, so a new component appears in the docs automatically, with its props table.

## Examples stay correct

`examples/*.tsx` are compiled against the package source:

```bash
npm run typecheck:examples -w expo-ui-easy-docs
```

To give a component an example, add `examples/<ComponentName>.tsx` exporting `Example`.
