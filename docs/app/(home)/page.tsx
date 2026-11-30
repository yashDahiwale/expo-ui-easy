import Link from 'next/link';
import { appName, gitConfig, siteDescription } from '@/lib/shared';

const CODE = `import {
  Host, Switch, Slider,
  Button, BottomNavigationBar,
} from 'expo-ui-easy';

export default function Settings() {
  const [enabled, setEnabled] = useState(true);
  const [value, setValue] = useState(0.65);

  return (
    <Host matchContents>
      <Switch
        value={enabled}
        onValueChange={setEnabled}
      />
      <Slider value={value} onValueChange={setValue} />
      <Button onPress={save}>Save</Button>
    </Host>
  );
}`;

const FEATURES = [
  {
    eyebrow: 'Host architecture',
    title: 'One shared Compose tree',
    copy: 'Compose siblings mount inside one efficient Host instead of creating a native root for every control.',
    visual: 'flow',
  },
  {
    eyebrow: 'Type-safe families',
    title: 'Fewer names. More capability.',
    copy: 'Related Expo primitives become focused components with discriminated props and complete native typings.',
    visual: 'types',
  },
  {
    eyebrow: 'Native ergonomics',
    title: 'React Native where it helps',
    copy: 'Use onPress, disabled, style and familiar layout habits while preserving Expo’s full component contracts.',
    visual: 'chips',
  },
  {
    eyebrow: 'Production ready',
    title: 'Built to stay in sync',
    copy: 'A manifest, generated contracts and CI checks detect every new, removed or renamed Expo export.',
    visual: 'checks',
  },
] as const;

const COMPONENTS = [
  { name: 'Button', slug: 'button', kind: 'Actions', preview: 'button' },
  { name: 'TextField', slug: 'text-field', kind: 'Inputs', preview: 'field' },
  { name: 'Switch', slug: 'switch', kind: 'Selection', preview: 'switch' },
  { name: 'Slider', slug: 'slider', kind: 'Controls', preview: 'slider' },
  { name: 'BottomNavigationBar', slug: 'bottom-navigation-bar', kind: 'Navigation', preview: 'nav' },
  { name: 'ProgressIndicator', slug: 'progress-indicator', kind: 'Feedback', preview: 'progress' },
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
    <main className="home-showcase relative flex-1 overflow-hidden bg-[#090a0f] text-slate-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="home-aurora" />

      <section className="relative mx-auto max-w-6xl px-6 pb-12 pt-16 text-center sm:pt-24">
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-1.5 text-xs font-medium text-sky-200 shadow-[0_0_30px_rgba(56,189,248,.12)]">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
          Android Jetpack Compose · React Native ergonomics
        </div>
        <h1 className="mx-auto max-w-5xl text-5xl font-black tracking-[-0.05em] text-white sm:text-7xl lg:text-[5.4rem] lg:leading-[1.02]">
          Jetpack Compose,
          <span className="block bg-gradient-to-r from-sky-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
            effortless in Expo.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Material 3 primitives with familiar React Native names, strict TypeScript and a shared Host model for native Android UI.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/docs/getting-started" className="rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(56,189,248,.25)] transition hover:-translate-y-0.5">
            Explore documentation →
          </Link>
          <Link href="/docs/components" className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500">
            Browse components
          </Link>
          <code className="rounded-xl border border-slate-800 bg-black/30 px-4 py-3 text-xs text-slate-300">
            <span className="mr-2 text-sky-400">$</span>npx expo install expo-ui-easy
          </code>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20" id="playground">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[.2em] text-slate-500">
            <span className="size-2 rounded-full bg-emerald-400" />
            Interactive architecture preview
          </div>
          <span className="hidden text-xs font-mono text-slate-600 sm:block">Material 3 · Android</span>
        </div>
        <div className="grid overflow-hidden rounded-2xl border border-slate-800 bg-[#0e1118]/90 shadow-2xl lg:grid-cols-[1.25fr_.75fr]">
          <div className="border-b border-slate-800 bg-[#0b0e15] lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-400/70" />
                <span className="size-2.5 rounded-full bg-amber-400/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 rounded-md border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-mono text-sky-300">App.tsx</span>
              </div>
              <span className="text-xs font-mono text-slate-600">TSX</span>
            </div>
            <div className="grid grid-cols-[42px_1fr] overflow-hidden p-5 font-mono text-[12px] leading-6 sm:text-[13px]">
              <div className="select-none border-r border-slate-800 pr-3 text-right text-slate-700">
                {Array.from({ length: 22 }, (_, index) => <div key={index}>{String(index + 1).padStart(2, '0')}</div>)}
              </div>
              <pre className="overflow-x-auto pl-4 text-slate-300"><code>{CODE}</code></pre>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 bg-black/20 px-5 py-3 text-[11px] font-mono">
              <span className="text-emerald-400">● Shared Host active</span>
              <span className="text-slate-600">UTF-8 · TypeScript</span>
            </div>
          </div>

          <div className="flex min-h-[520px] items-center justify-center bg-[radial-gradient(circle_at_top,#172033,transparent_65%)] p-8">
            <div className="w-full max-w-[285px] rounded-[2.5rem] border border-slate-600/50 bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 p-3 shadow-[0_25px_70px_rgba(0,0,0,.75),0_0_35px_rgba(56,189,248,.12)]">
              <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-black" />
              <div className="flex min-h-[430px] flex-col rounded-[2rem] border border-slate-800 bg-[#11151f] p-4">
                <div className="flex justify-between text-[10px] text-slate-500"><span>09:41</span><span>● ● ●</span></div>
                <div className="mt-5 flex items-center gap-2 border-b border-white/5 pb-3">
                  <div className="flex size-8 items-center justify-center rounded-xl bg-sky-400/15 font-black text-sky-300">E</div>
                  <div><div className="text-xs font-semibold">Compose Host</div><div className="text-[9px] text-slate-500">Material 3</div></div>
                </div>
                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl border border-white/5 bg-white/[.035] p-3">
                    <div className="flex items-center justify-between">
                      <div><div className="text-[11px] font-medium">Native Switch</div><div className="text-[9px] text-emerald-400">Status: enabled</div></div>
                      <div className="flex h-6 w-11 justify-end rounded-full bg-sky-500 p-0.5"><div className="size-5 rounded-full bg-white shadow" /></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/5 bg-black/20 p-1 text-center text-[9px]">
                    <span className="rounded-lg bg-sky-500 py-2 text-white">Turbo</span><span className="py-2 text-slate-500">Fabric</span><span className="py-2 text-slate-500">Direct</span>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-white/[.035] p-3">
                    <div className="mb-3 flex justify-between text-[10px]"><span>Elevation</span><span className="font-mono text-sky-300">65%</span></div>
                    <div className="relative h-1 rounded-full bg-slate-700"><div className="h-full w-[65%] rounded-full bg-sky-400" /><div className="absolute left-[62%] top-1/2 size-4 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(56,189,248,.7)]" /></div>
                  </div>
                </div>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <span className="text-[9px] font-mono text-slate-600">Native preview</span>
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-xl shadow-lg shadow-sky-500/20">✦</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-800/70 bg-[#0b0d13] px-6 py-20" id="architecture">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-4 text-xs font-mono uppercase tracking-[.2em] text-violet-400">Direct native architecture</div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Why <span className="text-sky-300">expo-ui-easy</span>?</h2>
            <p className="mt-4 text-slate-400">A smaller public API and one shared composition tree, without giving up Expo UI’s native features.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="home-glass-card rounded-2xl border border-slate-800 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-sky-400">{feature.eyebrow}</div>
                    <h3 className="mt-3 text-xl font-bold text-white">{feature.title}</h3>
                  </div>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-300">↳</div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.copy}</p>
                <FeatureVisual visual={feature.visual} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20" id="components">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-mono uppercase tracking-[.2em] text-emerald-400">Component previews</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Crafted for Material 3</h2>
          </div>
          <Link href="/docs/components" className="text-sm font-semibold text-sky-300 hover:text-sky-200">View all components →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map((component) => (
            <Link key={component.name} href={`/docs/components/${component.slug}`} className="home-glass-card rounded-2xl border border-slate-800 p-5 transition hover:-translate-y-1 hover:border-sky-400/30">
              <div className="mb-5 flex items-start justify-between"><div><div className="text-sm font-bold text-white">{component.name}</div><div className="mt-1 text-[11px] text-slate-500">{component.kind}</div></div><span className="text-slate-600">↗</span></div>
              <ComponentPreview kind={component.preview} />
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20" id="benchmarks">
        <div className="grid overflow-hidden rounded-2xl border border-slate-800 bg-[#10131b] lg:grid-cols-[.9fr_1.1fr]">
          <div className="border-b border-slate-800 p-7 lg:border-b-0 lg:border-r sm:p-10">
            <div className="text-xs font-mono uppercase tracking-widest text-sky-400">Benchmark suite</div>
            <h2 className="mt-4 text-3xl font-extrabold text-white">Compare every Host strategy</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">The included stress screen measures mount, full-list updates, single-row updates and unmount timing on your own Android hardware.</p>
            <div className="mt-7 flex gap-7"><Metric value="1k" label="test rows" /><Metric value="7" label="strategies" /><Metric value="4" label="operations" /></div>
          </div>
          <div className="p-7 sm:p-10">
            <div className="mb-6 flex items-center justify-between text-[11px] font-mono"><span className="text-slate-500">Median frame time</span><span className="text-emerald-400">lower is better</span></div>
            <BenchmarkBar label="NativeList recipe" value="0.98x" width="37%" color="bg-emerald-400" />
            <BenchmarkBar label="One Host · LazyColumn" value="0.98x" width="40%" color="bg-sky-400" />
            <BenchmarkBar label="RN FlatList baseline" value="1.00x" width="46%" color="bg-slate-500" />
            <BenchmarkBar label="One Host · Column" value="2.37x" width="78%" color="bg-violet-400" />
            <p className="mt-7 text-xs text-slate-600">Run the benchmark in the example app to collect device-specific numbers.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-sky-500/20 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-violet-500/10 p-7 sm:flex-row sm:items-center">
          <div><h2 className="text-xl font-bold text-white">Start building native Android UIs</h2><p className="mt-1 text-sm text-slate-400">Install the package and ship your first Compose Host.</p></div>
          <Link href="/docs/getting-started" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950">Get started →</Link>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-[#07080c] px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-slate-600 sm:flex-row">
          <span>{appName} · Jetpack Compose primitives for Expo Android</span>
          <div className="flex gap-5"><Link href="/docs">Docs</Link><a href={repository}>GitHub</a><Link href="/docs/benchmarks">Benchmarks</Link></div>
        </div>
      </footer>
    </main>
  );
}

function FeatureVisual({ visual }: { visual: 'flow' | 'types' | 'chips' | 'checks' }) {
  if (visual === 'flow') return <div className="mt-6 flex items-center gap-2 font-mono text-[10px] text-slate-400"><Box label="React Native" /><span className="text-sky-400">→</span><Box label="One Host" active /><span className="text-sky-400">→</span><Box label="Compose" /></div>;
  if (visual === 'types') return <div className="mt-6 flex flex-wrap gap-2">{['variant', 'orientation', 'mode', 'dialog'].map((item) => <code key={item} className="rounded-lg border border-violet-400/20 bg-violet-400/5 px-2.5 py-1.5 text-[11px] text-violet-300">{item}</code>)}</div>;
  if (visual === 'chips') return <div className="mt-6 flex flex-wrap gap-2">{['onPress', 'disabled', 'style', 'testID'].map((item) => <span key={item} className="rounded-full border border-slate-700 px-3 py-1.5 text-[11px] text-slate-300">{item}</span>)}</div>;
  return <div className="mt-6 grid grid-cols-2 gap-2 text-[11px] text-slate-400">{['Expo exports', 'Native views', 'Props contracts', 'Package output'].map((item) => <div key={item} className="rounded-lg border border-emerald-400/15 bg-emerald-400/5 px-3 py-2"><span className="mr-2 text-emerald-400">✓</span>{item}</div>)}</div>;
}

function Box({ label, active = false }: { label: string; active?: boolean }) {
  return <div className={`flex-1 rounded-lg border px-2 py-3 text-center ${active ? 'border-sky-400/40 bg-sky-400/10 text-sky-200' : 'border-slate-800 bg-black/20'}`}>{label}</div>;
}

function ComponentPreview({ kind }: { kind: string }) {
  return (
    <div className="flex h-28 items-center justify-center rounded-xl border border-slate-800 bg-[#090b10] p-4">
      {kind === 'button' && <span className="rounded-full bg-sky-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20">Create</span>}
      {kind === 'field' && <div className="w-full rounded-xl border border-sky-400/50 px-3 py-3 text-xs text-slate-500"><span className="block text-[9px] text-sky-300">Label</span>Email address</div>}
      {kind === 'switch' && <div className="flex h-7 w-12 items-center justify-end rounded-full bg-sky-500 p-0.5"><div className="size-6 rounded-full bg-white" /></div>}
      {kind === 'slider' && <div className="relative h-1.5 w-full rounded-full bg-slate-800"><div className="h-full w-2/3 rounded-full bg-sky-400" /><div className="absolute left-[62%] top-1/2 size-5 -translate-y-1/2 rounded-full bg-sky-300" /></div>}
      {kind === 'nav' && <div className="grid w-full grid-cols-3 rounded-xl bg-white/[.04] py-3 text-center text-[10px] text-slate-500"><span>○</span><span className="text-sky-300">●</span><span>○</span></div>}
      {kind === 'progress' && <div className="size-16 rounded-full border-[7px] border-sky-400 border-r-sky-400/10" />}
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return <div><div className="text-2xl font-black text-sky-300">{value}</div><div className="mt-1 text-[10px] uppercase tracking-widest text-slate-600">{label}</div></div>;
}

function BenchmarkBar({ label, value, width, color }: { label: string; value: string; width: string; color: string }) {
  return <div className="mb-5"><div className="mb-2 flex justify-between text-[11px]"><span className="text-slate-400">{label}</span><span className="font-mono text-slate-300">{value}</span></div><div className="h-2 rounded-full bg-slate-800"><div className={`h-full rounded-full ${color}`} style={{ width }} /></div></div>;
}
