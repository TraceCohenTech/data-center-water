"use client";
import { useMemo, useState } from "react";
import {
  Droplets,
  Zap,
  TrendingUp,
  Sprout,
  ExternalLink,
  ScaleIcon,
  Flag,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";
import {
  COMPARISON_BENCHMARKS,
  CONFIDENCE_GRADES,
  DC_HEADLINE,
  DC_SCENARIOS,
  GLOSSARY,
  METHODOLOGY,
  MetricType,
  SOURCES,
} from "./data";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Sparkline } from "@/components/Sparkline";

const METRIC_FILTERS: { key: MetricType | "All"; label: string }[] = [
  { key: "All", label: "All metrics" },
  { key: "Consumption", label: "Consumption" },
  { key: "Withdrawal", label: "Withdrawal" },
  { key: "Applied irrigation", label: "Applied irrigation" },
];

const METRIC_BADGE: Record<MetricType, string> = {
  Consumption: "bg-cyan-50 text-cyan-700 border-cyan-200",
  Withdrawal: "bg-orange-50 text-orange-700 border-orange-200",
  "Applied irrigation": "bg-amber-50 text-amber-700 border-amber-200",
};

export default function Page() {
  const [filter, setFilter] = useState<MetricType | "All">("All");

  const filtered = useMemo(() => {
    const rows =
      filter === "All"
        ? COMPARISON_BENCHMARKS
        : COMPARISON_BENCHMARKS.filter((r) => r.metricType === filter);
    return [...rows].sort((a, b) => b.bGal - a.bGal);
  }, [filter]);

  return (
    <div id="top" className="min-h-screen text-slate-900">
      <Nav />

      {/* HERO */}
      <header className="relative overflow-hidden bg-slate-950 text-white pt-24 sm:pt-28 pb-16 sm:pb-24 noise-overlay">
        <div className="mesh-bg" aria-hidden>
          <div className="mesh-blob-3" />
        </div>
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 pulse-dot" />
                  <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Sourced · LBNL · USGS · EPA · GCSAA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
                <Droplets className="h-3 w-3" aria-hidden="true" /> United States · 2023
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Do data centers really
              <br />
              <span className="text-cyan-300">use that much water?</span>
            </h1>
            <p className="mt-3 text-sm text-blue-200/80 font-mono tracking-wide uppercase">
              LBNL 2024 report · USGS Circular 1441 · updated 2026-07-18
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 text-base sm:text-xl text-blue-100/85 max-w-3xl leading-relaxed">
              The viral chart is directionally right and numerically misleading. U.S. data centers
              consumed <span className="text-white font-semibold">17.4 billion gallons</span> directly
              in 2023 — small next to agriculture. But that figure quietly excludes the water consumed
              generating their electricity, which is another 12× larger.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <Reveal delay={300}>
              <HeroStat
                label="Direct onsite, 2023"
                value={<><CountUp to={17.4} decimals={1} />B gal</>}
                sub="LBNL headline figure · Grade A"
                accent="from-cyan-400 to-blue-500"
              />
            </Reveal>
            <Reveal delay={380}>
              <HeroStat
                label="Direct + power generation"
                value={<><CountUp to={228.8} decimals={1} />B gal</>}
                sub="Often left out of comparisons"
                accent="from-orange-400 to-amber-500"
              />
            </Reveal>
            <Reveal delay={460}>
              <HeroStat
                label="Crop irrigation, for scale"
                value={<><CountUp to={43070} />B gal</>}
                sub="2,475× the direct DC figure"
                accent="from-emerald-400 to-cyan-500"
              />
            </Reveal>
            <Reveal delay={540}>
              <HeroStat
                label="2028 hyperscale direct"
                value={<><CountUp to={15.9} decimals={1} />–<CountUp to={32.8} decimals={1} />B</>}
                sub="Projection, hyperscale only"
                accent="from-red-400 to-orange-500"
              />
            </Reveal>
          </div>

          <Reveal delay={640}>
            <div className="mt-10 flex flex-wrap gap-3 text-xs text-blue-100/80">
              <a
                href="https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs hover:bg-white/10"
              >
                Read the LBNL report <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" /> Core rule: never mix withdrawal, consumption &amp; applied irrigation
              </span>
            </div>
          </Reveal>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 sm:px-6 py-12 sm:py-20 space-y-16 sm:space-y-24">
        {/* BENTO KPI GRID */}
        <section>
          <Reveal>
            <SectionTitle eyebrow="At a glance" title="Two very different data-center numbers" />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[130px] sm:auto-rows-[150px]">
            <Reveal delay={60} className="col-span-2 row-span-2">
              <div className="h-full rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 p-5 sm:p-6 text-white flex flex-col justify-between overflow-hidden relative card-hover">
                <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
                <div className="flex items-center gap-2 relative">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-wider opacity-80">Direct + power, 2023</span>
                </div>
                <div className="relative">
                  <div className="text-3xl sm:text-5xl font-bold text-white stat-glow-subtle">
                    <CountUp to={228.8} decimals={1} />B gal
                  </div>
                  <div className="text-xs sm:text-sm text-blue-100 mt-1">
                    17.4B onsite + 211.3B generating the electricity data centers use
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <BentoStat
                icon={Zap}
                label="Indirect electricity water"
                value={<><CountUp to={211.3} decimals={1} />B gal</>}
                color="bg-orange-50 text-orange-700"
                iconBg="bg-orange-100"
                spark={[0, 30, 90, 150, 211]}
                sparkColor="#f97316"
              />
            </Reveal>
            <Reveal delay={180}>
              <BentoStat
                icon={TrendingUp}
                label="Direct growth, 2014 → 2023"
                value={<><CountUp to={5.6} decimals={1} /> → <CountUp to={17.4} decimals={1} />B</>}
                color="bg-cyan-50 text-cyan-700"
                iconBg="bg-cyan-100"
                spark={[5.6, 8, 11, 14, 17.4]}
                sparkColor="#06b6d4"
              />
            </Reveal>
            <Reveal delay={240}>
              <BentoStat
                icon={Sprout}
                label="Irrigation vs DC direct"
                value={<><CountUp to={2475} />×</>}
                color="bg-emerald-50 text-emerald-700"
                iconBg="bg-emerald-100"
                spark={[100, 500, 1200, 1900, 2475]}
                sparkColor="#10b981"
              />
            </Reveal>
            <Reveal delay={300}>
              <BentoStat
                icon={ScaleIcon}
                label="Irrigation vs DC total"
                value={<><CountUp to={188} />×</>}
                color="bg-amber-50 text-amber-700"
                iconBg="bg-amber-100"
                spark={[50, 90, 130, 160, 188]}
                sparkColor="#f59e0b"
              />
            </Reveal>
          </div>
          <p className="mt-4 text-sm text-slate-600 max-w-2xl">
            Both DC numbers are correct — they measure different boundaries. LBNL's own headline is
            direct onsite (17.4B gal); adding the water consumed generating the electricity brings the
            operational footprint to 228.8B, which still excludes hardware manufacturing and construction.
          </p>
        </section>

        {/* COMPARISON CHART */}
        <section id="comparison" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              eyebrow="National comparison"
              title="Data centers next to every other major water user"
              sub="Bars are colored by Metric Type — withdrawal, consumption, and applied irrigation are not the same measurement and are never averaged together. Filter to compare like with like."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-wrap gap-2 mb-4">
              {METRIC_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition active:scale-[0.97] ${
                    filter === f.key
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <Card>
              <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Annual U.S. water, billion gallons</h3>
                  <p className="text-xs text-slate-500">Log scale · hover a bar for source compatibility notes</p>
                </div>
              </div>
              <div
                role="img"
                aria-label={`Bar chart comparing annual U.S. water use in billion gallons across sectors: ${filtered
                  .map((r) => `${r.label}, ${r.metricType}, ${r.bGal.toLocaleString()} billion gallons`)
                  .join(", ")}`}
                className="h-[360px] sm:h-[440px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={filtered}
                    layout="vertical"
                    margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis
                      type="number"
                      scale="log"
                      domain={[100, 60000]}
                      tick={{ fill: "#475569", fontSize: 11 }}
                      tickFormatter={(v) => `${v.toLocaleString()}`}
                    />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={170}
                      tick={{ fill: "#334155", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{ background: "#0f172a", border: "none", borderRadius: 8, color: "#fff" }}
                      labelStyle={{ color: "#94a3b8" }}
                      formatter={(v: number, _n, p: any) => [
                        `${v.toLocaleString()}B gal · ${p.payload.metricType}`,
                        p.payload.compatibility,
                      ]}
                    />
                    <Bar dataKey="bGal" radius={[0, 8, 8, 0]} animationDuration={900} animationEasing="ease-out">
                      {filtered.map((r, idx) => (
                        <Cell key={idx} fill={r.color} />
                      ))}
                      <LabelList
                        dataKey="bGal"
                        position="right"
                        formatter={(v: number) => v.toLocaleString()}
                        style={{ fill: "#334155", fontSize: 11, fontWeight: 600 }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(["Consumption", "Withdrawal", "Applied irrigation"] as MetricType[]).map((m) => (
                  <div key={m} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${METRIC_BADGE[m]}`}>
                    {m}
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.slice(0, 6).map((r) => (
                <div key={r.label} className="rounded-xl border border-slate-200 bg-white p-4 card-hover">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="font-bold text-slate-900 text-sm">{r.label}</div>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 text-white shrink-0"
                      style={{ background: r.color }}
                    >
                      {r.bGal.toLocaleString()}B
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 leading-snug">{r.note}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* SCENARIOS TIMELINE */}
        <section id="scenarios" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              eyebrow="Growth trajectory"
              title="Direct data-center water use, 2014–2028"
              sub="Historical estimates plus LBNL's 2028 hyperscale-only projection range. Direct onsite water tripled from 2014 to 2023; the broader operational footprint (adding power generation) is a separate, larger number."
            />
          </Reveal>
          <Reveal delay={100}>
            <Card>
              <div
                role="img"
                aria-label={`Bar chart of direct data-center water use from 2014 to 2028: ${DC_SCENARIOS.map(
                  (s) => `${s.year} ${s.label}, ${s.bGal} billion gallons, ${s.status}`
                ).join(", ")}`}
                className="h-[260px] sm:h-[320px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DC_SCENARIOS} margin={{ top: 16, right: 16, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="scenGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#0891b2" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fill: "#475569", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#475569", fontSize: 11 }} tickFormatter={(v) => `${v}B`} />
                    <Tooltip
                      contentStyle={{ background: "#0f172a", border: "none", borderRadius: 8, color: "#fff" }}
                      labelStyle={{ color: "#94a3b8" }}
                      formatter={(v: number, _n, p: any) => [`${v}B gal · ${p.payload.boundary}`, p.payload.status]}
                    />
                    <Bar dataKey="bGal" radius={[8, 8, 0, 0]} animationBegin={100} animationDuration={1000} animationEasing="ease-out">
                      {DC_SCENARIOS.map((r, idx) => (
                        <Cell key={idx} fill={r.status === "Projection" ? "#f97316" : r.boundary.includes("power") ? "#f59e0b" : "#06b6d4"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
                <LegendDot color="#06b6d4" label="Direct onsite" />
                <LegendDot color="#f59e0b" label="Direct + power (calculated)" />
                <LegendDot color="#f97316" label="Projection (hyperscale only)" />
              </div>
            </Card>
          </Reveal>
        </section>

        {/* METHODOLOGY */}
        <section id="methodology" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              eyebrow="Methodology"
              title="Eight ways this comparison usually goes wrong"
              sub="Every figure above is annotated with its Metric Type and Boundary specifically to avoid these errors."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {METHODOLOGY.map((m) => (
                <details
                  key={m.issue}
                  className="group rounded-xl border border-slate-200 bg-white p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex items-center justify-between gap-3 cursor-pointer font-bold text-slate-900 text-sm sm:text-base">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                      {m.issue}
                    </span>
                    <span className="text-slate-400 group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm">
                    <div>
                      <span className="text-emerald-700 font-semibold text-xs uppercase tracking-wide">Correct treatment</span>
                      <p className="text-slate-700">{m.correct}</p>
                    </div>
                    <div>
                      <span className="text-red-600 font-semibold text-xs uppercase tracking-wide">Common error</span>
                      <p className="text-slate-700">{m.error}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Card>
                <h3 className="font-bold text-slate-900 mb-3">Glossary</h3>
                <dl className="space-y-2.5">
                  {GLOSSARY.map((g) => (
                    <div key={g.term}>
                      <dt className="text-sm font-semibold text-slate-900">{g.term}</dt>
                      <dd className="text-xs text-slate-600 leading-snug">{g.def}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
              <Card>
                <h3 className="font-bold text-slate-900 mb-3">Confidence grades used in this dataset</h3>
                <div className="space-y-2">
                  {CONFIDENCE_GRADES.map((c) => (
                    <div key={c.grade} className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2">
                      <span
                        className="h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ background: c.color }}
                      >
                        {c.grade}
                      </span>
                      <span className="text-sm text-slate-700">{c.meaning}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                  Every benchmark above is Grade A or B — authoritative reported or modeled figures, not
                  advocacy estimates.
                </p>
              </Card>
            </div>
          </Reveal>
        </section>

        {/* SOURCES */}
        <section id="sources" className="scroll-mt-20">
          <Reveal>
            <SectionTitle eyebrow="Sources" title="Where every number comes from" />
          </Reveal>
          <Reveal delay={100}>
            <Card>
              <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="w-full min-w-[640px] text-sm">
                  <caption className="sr-only">Sources for every water-use figure in this dashboard</caption>
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-2 pr-4">Organization</th>
                      <th scope="col" className="py-2 pr-4">Reference year</th>
                      <th scope="col" className="py-2 pr-4">Used for</th>
                      <th scope="col" className="py-2 pr-4">Quality notes</th>
                      <th scope="col" className="py-2 pr-4">Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOURCES.map((s) => (
                      <tr key={s.url} className="border-b border-slate-100">
                        <td className="py-3 pr-4 font-semibold text-slate-900">{s.org}</td>
                        <td className="py-3 pr-4 tabular-nums text-slate-700">{s.year}</td>
                        <td className="py-3 pr-4 text-slate-700">{s.use}</td>
                        <td className="py-3 pr-4 text-slate-500 text-xs max-w-[220px]">{s.quality}</td>
                        <td className="py-3 pr-4">
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold text-xs"
                          >
                            View <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </Reveal>
        </section>

        {/* Closing manifesto */}
        <Reveal>
          <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 sm:p-10 text-white relative overflow-hidden noise-overlay">
            <div className="absolute inset-0 grid-pattern opacity-50" />
            <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
              <div className="lg:col-span-3">
                <div className="text-xs uppercase tracking-[0.25em] text-cyan-300 font-bold mb-3 flex items-center gap-2">
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" /> The bottom line
                </div>
                <p className="text-xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Data centers remain a small national water user next to irrigated agriculture —
                  <span className="text-cyan-300"> but local basin stress and potable peak demand can still be material.</span>
                </p>
                <p className="mt-4 text-sm text-blue-100/80 max-w-xl leading-relaxed">
                  National scale is not the same question as local impact. A facility drawing from a
                  stressed aquifer or a peak-summer grid matters even if the U.S. total looks small.
                </p>
              </div>
              <div className="lg:col-span-2 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4">
                  <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Direct, 2023</div>
                  <div className="text-3xl sm:text-4xl font-bold text-white mt-1">17.4B</div>
                  <div className="text-xs text-blue-100 mt-1">gallons</div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4">
                  <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">+ Power</div>
                  <div className="text-3xl sm:text-4xl font-bold text-cyan-300 mt-1">228.8B</div>
                  <div className="text-xs text-blue-100 mt-1">gallons total</div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4">
                  <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Irrigation</div>
                  <div className="text-3xl sm:text-4xl font-bold text-white mt-1">43,070B</div>
                  <div className="text-xs text-blue-100 mt-1">gallons/year</div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4">
                  <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">USGS data</div>
                  <div className="text-3xl sm:text-4xl font-bold text-cyan-300 mt-1">2015</div>
                  <div className="text-xs text-blue-100 mt-1">latest full national compilation</div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10 mt-12">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 text-center">
          <p className="text-sm text-slate-600 mb-3">
            Sourced from LBNL, USGS, EPA and GCSAA — see the{" "}
            <a href="#sources" className="text-blue-600 hover:underline font-semibold">
              full source log
            </a>
            . Not a substitute for basin-level or local water-scarcity analysis.
          </p>
          <p className="text-sm text-slate-500">
            Built by{" "}
            <a
              href="https://x.com/Trace_Cohen"
              target="_blank"
              rel="noopener"
              className="text-blue-600 hover:underline font-semibold"
            >
              @Trace_Cohen
            </a>
            {" · "}
            <a href="mailto:t@nyvp.com" className="text-blue-600 hover:underline font-semibold">
              t@nyvp.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function SectionTitle({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 sm:mb-8">
      {eyebrow && (
        <div className="text-xs uppercase tracking-[0.2em] text-blue-600 font-semibold mb-2">{eyebrow}</div>
      )}
      <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">{title}</h2>
      {sub && <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">{sub}</p>}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function HeroStat({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
  accent: string;
}) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-5 gradient-border">
      <div className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-white/70 font-semibold relative z-10">
        {label}
      </div>
      <div className="text-2xl sm:text-4xl font-bold mt-2 text-white stat-glow-subtle relative z-10">
        {value}
      </div>
      {sub && <div className="text-xs text-white/70 mt-1 relative z-10">{sub}</div>}
    </div>
  );
}

function BentoStat({
  icon: Icon,
  label,
  value,
  color,
  iconBg,
  spark,
  sparkColor,
}: {
  icon: any;
  label: string;
  value: React.ReactNode;
  color: string;
  iconBg: string;
  spark?: number[];
  sparkColor?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between card-hover relative overflow-hidden">
      {spark && sparkColor && (
        <div className="absolute bottom-0 right-0 opacity-60" aria-hidden="true">
          <Sparkline data={spark} color={sparkColor} width={90} height={40} />
        </div>
      )}
      <div className={`h-8 w-8 rounded-lg ${iconBg} flex items-center justify-center relative`}>
        <Icon className={`h-4 w-4 ${color.split(" ")[1]}`} aria-hidden="true" />
      </div>
      <div className="relative">
        <div className="text-xs text-slate-500 font-medium">{label}</div>
        <div className="text-lg sm:text-2xl font-bold text-slate-900 mt-0.5">{value}</div>
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />
      {label}
    </span>
  );
}
