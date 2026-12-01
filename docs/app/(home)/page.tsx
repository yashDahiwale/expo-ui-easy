import Link from 'next/link';
import { ArrowRight, Box, Check, Code2, Layers3, Puzzle } from 'lucide-react';
import { appName, gitConfig, siteDescription } from '@/lib/shared';

const COMPONENTS = [
  { name: 'Button', slug: 'button', kind: 'Actions' },
  { name: 'TextField', slug: 'text-field', kind: 'Inputs' },
  { name: 'Switch', slug: 'switch', kind: 'Selection' },
  { name: 'Slider', slug: 'slider', kind: 'Controls' },
  { name: 'BottomNavigationBar', slug: 'bottom-navigation-bar', kind: 'Navigation' },
  { name: 'ProgressIndicator', slug: 'progress-indicator', kind: 'Feedback' },
] as const;

const BENEFITS = [
  {
    icon: Layers3,
    title: 'One native host',
    copy: 'Compose components share a single native tree instead of creating a root for every control.',
  },
  {
    icon: Code2,
    title: 'Familiar React APIs',
    copy: 'Use clear props, TypeScript inference and React Native conventions without losing Expo UI contracts.',
  },
  {
    icon: Puzzle,
    title: 'Smaller component families',
    copy: 'Related native primitives are grouped into focused components that are easier to discover and maintain.',
  },
] as const;

export default function HomePage() {
  const repository = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: appName,
    description: siteDescription,
    programmingLanguage: 'TypeScript',
    codeRepository: repository,
  };

  return (
    <main className="flex-1 bg-fd-background text-fd-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-muted/40 px-3 py-1.5 text-xs font-medium text-fd-muted-foreground">
          <span className="size-1.5 rounded-full bg-fd-primary" />
          Jetpack Compose for Expo Android
        </div>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
          Native Material 3 UI,
          <span className="block text-fd-primary">made simple for React Native.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-fd-muted-foreground sm:text-lg">
          Build Android interfaces with focused TypeScript components, familiar React APIs and an efficient shared Compose Host.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs/getting-started"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-semibold text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/components"
            className="rounded-lg border border-fd-border bg-fd-background px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-fd-muted"
          >
            Browse components
          </Link>
        </div>
        <div className="mt-7">
          <code className="rounded-md border border-fd-border bg-fd-muted/40 px-3 py-2 text-xs text-fd-muted-foreground sm:text-sm">
            <span className="text-fd-primary">$</span> npx expo install expo-ui-easy
          </code>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20" aria-labelledby="example-heading">
        <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-card shadow-sm">
          <div className="flex items-center justify-between border-b border-fd-border px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Box className="size-4 text-fd-primary" />
              <span id="example-heading">A shared Compose Host</span>
            </div>
            <span className="font-mono text-xs text-fd-muted-foreground">Settings.tsx</span>
          </div>
          <pre className="home-code overflow-x-auto px-5 py-6 text-[13px] leading-6 sm:px-7 sm:text-sm">
            <code>
              <span className="syntax-keyword">import</span> {'{ '}
              <span className="syntax-function">useState</span> {'} '}
              <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;{'\n'}
              <span className="syntax-keyword">import</span> {'{ '}
              <span className="syntax-type">Host</span>, <span className="syntax-type">Switch</span>,{' '}
              <span className="syntax-type">Slider</span>, <span className="syntax-type">Button</span>{' } '}
              <span className="syntax-keyword">from</span> <span className="syntax-string">'expo-ui-easy'</span>;{'\n\n'}
              <span className="syntax-keyword">export default function</span>{' '}
              <span className="syntax-function">Settings</span>() {'{\n'}
              {'  '}<span className="syntax-keyword">const</span> [enabled, setEnabled] ={' '}
              <span className="syntax-function">useState</span>(<span className="syntax-boolean">true</span>);{'\n'}
              {'  '}<span className="syntax-keyword">const</span> [value, setValue] ={' '}
              <span className="syntax-function">useState</span>(<span className="syntax-number">0.65</span>);{'\n\n'}
              {'  '}<span className="syntax-keyword">return</span> ({'\n'}
              {'    '}&lt;<span className="syntax-type">Host</span> matchContents&gt;{'\n'}
              {'      '}&lt;<span className="syntax-type">Switch</span> value={'{'}enabled{'}'}{' '}
              onValueChange={'{'}setEnabled{'}'} /&gt;{'\n'}
              {'      '}&lt;<span className="syntax-type">Slider</span> value={'{'}value{'}'}{' '}
              onValueChange={'{'}setValue{'}'} /&gt;{'\n'}
              {'      '}&lt;<span className="syntax-type">Button</span> onPress={'{'}save{'}'}&gt;Save&lt;/<span className="syntax-type">Button</span>&gt;{'\n'}
              {'    '}&lt;/<span className="syntax-type">Host</span>&gt;{'\n'}
              {'  '});{'\n'}
              {'}'}
            </code>
          </pre>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, copy }) => (
            <div key={title}>
              <Icon className="mb-3 size-5 text-fd-primary" strokeWidth={1.8} />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-fd-border bg-fd-muted/25" id="components">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fd-primary">Component library</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">Start with the essentials</h2>
            </div>
            <Link href="/docs/components" className="inline-flex items-center gap-1 text-sm font-semibold text-fd-primary hover:underline">
              View all components
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid overflow-hidden rounded-xl border border-fd-border bg-fd-card sm:grid-cols-2">
            {COMPONENTS.map((component) => (
              <Link
                key={component.name}
                href={`/docs/components/${component.slug}`}
                className="group flex items-center justify-between border-b border-fd-border p-5 transition-colors last:border-b-0 hover:bg-fd-muted/50 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <div>
                  <span className="font-medium">{component.name}</span>
                  <span className="ml-3 text-xs text-fd-muted-foreground">{component.kind}</span>
                </div>
                <ArrowRight className="size-4 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
        <div className="mx-auto mb-4 flex size-9 items-center justify-center rounded-full bg-fd-primary/10 text-fd-primary">
          <Check className="size-5" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready to build native Android UI?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-fd-muted-foreground sm:text-base">
          Follow the quick start, install the package and compose your first native screen.
        </p>
        <Link
          href="/docs/getting-started"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-semibold text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
        >
          Open the quick start
          <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
