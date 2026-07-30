"use client";
import { useMemo, useState } from "react";
import {
  Droplets,
  TrendingUp,
  ExternalLink,
  Scale,
  Flag,
  BookOpen,
  ShieldCheck,
  Server,
  Database,
  AlertTriangle,
} from "lucide-react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  COMPARISON_BENCHMARKS,
  CONFIDENCE_DISTRIBUTION,
  CONFIDENCE_GRADES,
  FOOTPRINT_BUILDUP,
  FREAKONOMICS,
  GLOSSARY,
  GOLF_WATER_SPLIT,
  IRRIGATION_INTENSITY,
  METHODOLOGY,
  MetricType,
  SOURCES,
  UNIT_CONVERSIONS,
} from "./data";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Sparkline } from "@/components/Sparkline";
import { CoolingLoop } from "@/components/CoolingLoop";

const METRIC_FILTERS: { key: MetricType | "All"; label: string }[] = [
  { key: "All", label: "All metrics" },
  { key: "Consumption", label: "Consumption" },
  { key: "Withdrawal", label: "Withdrawal" },
  { key: "Applied irrigation", label: "Applied irrigation" },
];

const METRIC_BADGE: Record<MetricType, string> = {
  Consumption: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  Withdrawal: "bg-orange-500/10 text-orange-300 border-orange-500/30",
  "Applied irrigation": "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

const TONE_CLASSES: Record<string, { text: string }> = {
  cyan: { text: "text-cyan-300" },
  orange: { text: "text-orange-300" },
  amber: { text: "text-amber-300" },
  emerald: { text: "text-emerald-300" },
};

const GROWTH_SERIES = [
  { year: "2014", direct: 5.6, band: null as [number, number] | null },
  { year: "2023", direct: 17.4, band: [17.4, 17.4] as [number, number] },
  { year: "2028", direct: null as number | null, band: [15.9, 32.8] as [number, number] },
];

const toHouseholds = (bGal: number) => Math.round((bGal * 1e9) / UNIT_CONVERSIONS.householdGalPerYear);
const toPools = (bGal: number) => Math.round((bGal * 1e9) / UNIT_CONVERSIONS.poolGal);
const fmt = (n: number) => n.toLocaleString();

export default function Page() {
  const [filter, setFilter] = useState<MetricType | "All">("All");

  const filtered = useMemo(() => {
    const rows =
      filter === "All" ? COMPARISON_BENCHMARKS : COMPARISON_BENCHMARKS.filter((r) => r.metricType === filter);
    return [...rows].sort((a, b) => b.bGal - a.bGal);
  }, [filter]);

  const confidenceTotal = CONFIDENCE_DISTRIBUTION.reduce((s, c) => s + c.count, 0);

  return (
    <div id="top" className="min-h-screen text-slate-200">
      <Nav />

      {/* HERO */}
      <header className="relative overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14">
        <div className="mesh-bg" aria-hidden>
          <div className="mesh-blob-3" />
        </div>
        <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300 mono-readout">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 pulse-dot" />
                  <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                SOURCED · LBNL · USGS · EPA · GCSAA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-slate-300 mono-readout">
                <Droplets className="h-3 w-3" aria-hidden="true" /> UNITED STATES · 2023
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white">
              Do data centers really
              <br />
              <span className="text-cyan-300">use that much water?</span>
            </h1>
            <p className="mt-3 text-sm text-blue-200/80 mono-readout tracking-wide uppercase">
              LBNL 2024 report · USGS Circular 1441 · updated 2026-07-18
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-5 text-base sm:text-xl text-slate-300 max-w-3xl leading-relaxed">
              The viral chart is directionally right and numerically misleading. U.S. data centers
              consumed <span className="text-white font-semibold">17.4 billion gallons</span> directly
              in 2023 — small next to agriculture. But that figure quietly excludes the water consumed
              generating their electricity, which is another 12× larger.
            </p>
          </Reveal>

          {/* Instrument rack — dense stat modules instead of one big bento cell */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            {[
              { label: "DIRECT · 2023", value: <><CountUp to={17.4} decimals={1} />B</>, sub: "gal, Grade A", dot: "text-cyan-400", delay: 260 },
              { label: "DIRECT + POWER", value: <><CountUp to={228.8} decimals={1} />B</>, sub: "gal total", dot: "text-orange-400", delay: 320 },
              { label: "INDIRECT ONLY", value: <><CountUp to={211.3} decimals={1} />B</>, sub: "power-plant water", dot: "text-orange-400", delay: 380 },
              { label: "DIRECT · 2014", value: <><CountUp to={5.6} decimals={1} />B</>, sub: "gal, baseline", dot: "text-slate-400", delay: 440 },
              { label: "IRRIGATION, SCALE", value: <><CountUp to={43070} />B</>, sub: "2,475× DC direct", dot: "text-emerald-400", delay: 500 },
              { label: "2028 HYPERSCALE", value: <>15.9–32.8B</>, sub: "projected range", dot: "text-amber-400", delay: 560 },
            ].map((s) => (
              <Reveal key={s.label} delay={s.delay}>
                <div className="console-panel px-3 py-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`rack-dot ${s.dot}`} aria-hidden="true" />
                    <span className="text-[9px] sm:text-[10px] mono-readout tracking-wider text-slate-500">{s.label}</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-white mono-readout leading-tight">{s.value}</div>
                  <div className="text-[10px] text-slate-500">{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={640}>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-blue-100/80">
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

      <main className="mx-auto max-w-[1600px] px-4 sm:px-6 pb-16 sm:pb-20 space-y-12 sm:space-y-16">
        {/* SYSTEM SCHEMATIC */}
        <section id="schematic" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              icon={Server}
              eyebrow="System schematic"
              title="Where the water actually goes"
              sub="Two separate loops, two separate boundaries. LBNL's headline number is only the left loop — the right loop is usually left out of viral comparisons entirely."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              <ConsolePanel className="lg:col-span-3 p-4 sm:p-6">
                <PanelHeader label="COOLING_LOOP.SVG" dot="text-cyan-400" />
                <CoolingLoop />
              </ConsolePanel>
              <ConsolePanel className="lg:col-span-2 p-4 sm:p-6 flex flex-col">
                <PanelHeader label="FOOTPRINT_BUILDUP" dot="text-orange-400" />
                <div
                  role="img"
                  aria-label={`Stacked bar showing the 228.8 billion gallon total data-center footprint is built from ${FOOTPRINT_BUILDUP.map(
                    (f) => `${f.segment}: ${f.bGal} billion gallons`
                  ).join(" plus ")}`}
                  className="h-[140px] sm:h-[160px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[{ name: "2023", ...Object.fromEntries(FOOTPRINT_BUILDUP.map((f) => [f.segment, f.bGal])) }]}
                      layout="vertical"
                      margin={{ top: 8, right: 40, left: 0, bottom: 8 }}
                    >
                      <XAxis type="number" hide domain={[0, 240]} />
                      <YAxis type="category" dataKey="name" hide />
                      <Tooltip
                        contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
                        formatter={(v: number, n: string) => [`${v}B gal`, n]}
                      />
                      {FOOTPRINT_BUILDUP.map((f) => (
                        <Bar key={f.segment} dataKey={f.segment} stackId="a" fill={f.color} radius={[6, 6, 6, 6]}>
                          <LabelList dataKey={f.segment} position="insideLeft" formatter={(v: number) => `${v}B`} style={{ fill: "#05070d", fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                  {FOOTPRINT_BUILDUP.map((f) => (
                    <LegendDot key={f.segment} color={f.color} label={f.segment} />
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  LBNL's own headline is <strong className="text-white">17.4B gal</strong> — direct onsite only.
                  Adding the water consumed generating the electricity data centers draw brings the operational
                  footprint to <strong className="text-white">228.8B gal</strong>, which still excludes hardware
                  manufacturing and construction.
                </p>
                <p className="mt-2 text-[11px] text-slate-500 italic">
                  17.4 and 211.3 are each independently rounded to one decimal; the unrounded figures
                  (17.44 + 211.34) sum to 228.8.
                </p>
              </ConsolePanel>
            </div>
          </Reveal>
        </section>

        {/* COMPARISON CHART */}
        <section id="comparison" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              icon={Scale}
              eyebrow="National comparison"
              title="Data centers next to every other major water user"
              sub="Bars are colored by Metric Type — withdrawal, consumption, and applied irrigation are not the same measurement and are never averaged together."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-wrap gap-2 mb-4">
              {METRIC_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold border mono-readout transition active:scale-[0.97] ${
                    filter === f.key
                      ? "bg-cyan-500/15 text-cyan-300 border-cyan-400/40"
                      : "bg-transparent text-slate-400 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ConsolePanel className="p-4 sm:p-6">
              <PanelHeader label="ANNUAL_US_WATER_BGAL · LOG SCALE" dot="text-cyan-400" sub="hover a bar for source compatibility notes" />
              <div
                role="img"
                aria-label={`Bar chart comparing annual U.S. water use in billion gallons across sectors: ${filtered
                  .map((r) => `${r.label}, ${r.metricType}, ${r.bGal.toLocaleString()} billion gallons`)
                  .join(", ")}`}
                className="h-[360px] sm:h-[440px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={filtered} layout="vertical" margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                    <XAxis
                      type="number"
                      scale="log"
                      domain={[100, 60000]}
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => `${v.toLocaleString()}`}
                    />
                    <YAxis type="category" dataKey="label" width={170} tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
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
                        style={{ fill: "#cbd5e1", fontSize: 11, fontWeight: 600 }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(["Consumption", "Withdrawal", "Applied irrigation"] as MetricType[]).map((m) => (
                  <div key={m} className={`rounded-lg border px-3 py-2 text-xs font-semibold mono-readout ${METRIC_BADGE[m]}`}>
                    {m}
                  </div>
                ))}
              </div>
            </ConsolePanel>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.slice(0, 6).map((r) => (
                <div key={r.label} className="console-panel p-4 card-hover">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="font-bold text-white text-sm">{r.label}</div>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 shrink-0 mono-readout"
                      style={{ background: `${r.color}22`, color: r.color }}
                    >
                      {r.bGal.toLocaleString()}B
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 leading-snug">{r.note}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* FREAKONOMICS */}
        <section id="freakonomics" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              icon={AlertTriangle}
              eyebrow="Freakonomics"
              title="The comparisons that actually change the conversation"
              sub="Same sourced multipliers as the chart above, reframed as sentences. The real story isn't 'data centers vs. nothing' — it's data centers vs. everything else that already dwarfs them."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FREAKONOMICS.map((f) => {
                const tone = TONE_CLASSES[f.tone];
                return (
                  <div key={f.headline} className="console-panel p-4 sm:p-5 card-hover">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`rack-dot ${tone.text}`} aria-hidden="true" />
                      <div className={`text-2xl sm:text-3xl font-bold mono-readout ${tone.text}`}>{f.stat}</div>
                    </div>
                    <div className="font-bold text-white text-sm leading-snug">{f.headline}</div>
                    <div className="mt-2 text-xs text-slate-400 leading-relaxed">{f.detail}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Deeper cuts: irrigation intensity, golf water quality, unit conversions */}
          <Reveal delay={200}>
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
              <ConsolePanel className="p-4 sm:p-5">
                <PanelHeader label="IRRIGATION_INTENSITY" dot="text-emerald-400" sub="acre-feet applied per irrigated acre / year" />
                <div
                  role="img"
                  aria-label={`Bar chart of irrigation intensity in acre-feet per acre per year: ${IRRIGATION_INTENSITY.map(
                    (r) => `${r.label}, ${r.acreFeetPerAcre}, confidence grade ${r.grade}`
                  ).join(", ")}`}
                  className="h-[190px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={IRRIGATION_INTENSITY} layout="vertical" margin={{ top: 4, right: 30, left: 8, bottom: 4 }}>
                      <XAxis type="number" tick={{ fill: "#64748b", fontSize: 10 }} />
                      <YAxis type="category" dataKey="label" width={110} tick={{ fill: "#cbd5e1", fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
                        formatter={(v: number, _n, p: any) => [`${v} acre-ft/acre · Grade ${p.payload.grade}`, p.payload.note]}
                      />
                      <Bar dataKey="acreFeetPerAcre" radius={[0, 6, 6, 0]}>
                        {IRRIGATION_INTENSITY.map((r, idx) => (
                          <Cell key={idx} fill={r.grade === "C" ? "#f59e0b" : "#34d399"} />
                        ))}
                        <LabelList dataKey="acreFeetPerAcre" position="right" style={{ fill: "#cbd5e1", fontSize: 10, fontWeight: 600 }} />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-2 text-xs text-slate-500 leading-snug">
                  Alfalfa (Grade C, illustrative) runs roughly 2× the national cropland average per acre.
                </p>
              </ConsolePanel>

              <ConsolePanel className="p-4 sm:p-5">
                <PanelHeader label="GOLF_WATER_QUALITY" dot="text-sky-400" sub="applied irrigation, by source" />
                <div
                  role="img"
                  aria-label={`Donut chart of golf-course irrigation water quality: ${GOLF_WATER_SPLIT.map(
                    (g) => `${g.label} ${g.pct}%`
                  ).join(", ")}`}
                  className="h-[190px] flex items-center justify-center"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={GOLF_WATER_SPLIT}
                        dataKey="pct"
                        nameKey="label"
                        innerRadius={45}
                        outerRadius={72}
                        paddingAngle={2}
                        strokeWidth={0}
                      >
                        {GOLF_WATER_SPLIT.map((g, idx) => (
                          <Cell key={idx} fill={g.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
                        formatter={(v: number, n: string) => [`${v}%`, n]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-slate-400 justify-center">
                  {GOLF_WATER_SPLIT.map((g) => (
                    <LegendDot key={g.label} color={g.color} label={`${g.label} · ${g.pct}%`} />
                  ))}
                </div>
              </ConsolePanel>

              <ConsolePanel className="p-4 sm:p-5">
                <PanelHeader label="UNIT_CONVERSION" dot="text-slate-400" sub="illustrative arithmetic, not sourced facts" />
                <div className="space-y-2 mt-1">
                  {UNIT_CONVERSIONS.rows.map((r) => (
                    <div key={r.label} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
                      <div className="text-xs text-slate-300 leading-snug pr-2">{r.label}</div>
                      <div className="text-right shrink-0">
                        <div className="mono-readout text-sm font-bold text-white">{fmt(toPools(r.bGal))} pools</div>
                        <div className="mono-readout text-[10px] text-slate-500">{fmt(toHouseholds(r.bGal))} households/yr</div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-slate-500 leading-relaxed italic">{UNIT_CONVERSIONS.disclaimer}</p>
              </ConsolePanel>
            </div>
          </Reveal>
        </section>

        {/* SCENARIOS / OVER TIME */}
        <section id="scenarios" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              icon={TrendingUp}
              eyebrow="Over time"
              title="Direct data-center water use, 2014–2028"
              sub="Historical estimates plus LBNL's 2028 hyperscale-only projection band. Direct onsite water tripled from 2014 to 2023 — and the projection range itself signals how uncertain 2028 really is."
            />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Reveal delay={100} className="lg:col-span-2">
              <ConsolePanel className="p-4 sm:p-6 h-full">
                <PanelHeader label="DIRECT_ONSITE_TREND" dot="text-cyan-400" />
                <div
                  role="img"
                  aria-label={`Line and band chart of direct data-center water use: 2014, 5.6 billion gallons; 2023, 17.4 billion gallons; 2028 projected range, 15.9 to 32.8 billion gallons, hyperscale only.`}
                  className="h-[280px] sm:h-[320px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={GROWTH_SERIES} margin={{ top: 16, right: 16, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="year" tick={{ fill: "#64748b", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#64748b", fontSize: 11 }} tickFormatter={(v) => `${v}B`} />
                      <Tooltip
                        contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
                        labelStyle={{ color: "#94a3b8" }}
                        formatter={(v: any, n: string) =>
                          Array.isArray(v)
                            ? [`${v[0]}–${v[1]}B gal (projected, hyperscale only)`, "2028 range"]
                            : [`${v}B gal (historical)`, "Direct onsite"]
                        }
                      />
                      <Area type="monotone" dataKey="band" stroke="#fb923c" fill="#fb923c" fillOpacity={0.25} connectNulls />
                      <Line
                        type="monotone"
                        dataKey="direct"
                        stroke="#22d3ee"
                        strokeWidth={3}
                        dot={{ r: 6, fill: "#22d3ee", stroke: "#05070d", strokeWidth: 2 }}
                        connectNulls={false}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                  <LegendDot color="#22d3ee" label="Direct onsite (historical)" />
                  <LegendDot color="#fb923c" label="Projected range (hyperscale only)" />
                </div>
              </ConsolePanel>
            </Reveal>

            <Reveal delay={200}>
              <ConsolePanel className="p-4 sm:p-6 h-full flex flex-col">
                <PanelHeader label="DATA_QUALITY" dot="text-emerald-400" sub={`${confidenceTotal} sourced benchmark rows`} />
                <div
                  role="img"
                  aria-label={`Donut chart of confidence grades across ${confidenceTotal} benchmark rows: ${CONFIDENCE_DISTRIBUTION.map(
                    (c) => `Grade ${c.grade}, ${c.count} rows, ${c.meaning}`
                  ).join(", ")}`}
                  className="h-[160px] flex items-center justify-center"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={CONFIDENCE_DISTRIBUTION} dataKey="count" nameKey="grade" innerRadius={38} outerRadius={62} paddingAngle={3} strokeWidth={0}>
                        {CONFIDENCE_DISTRIBUTION.map((c, idx) => (
                          <Cell key={idx} fill={c.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "#0b1220", border: "1px solid #164e63", borderRadius: 8, color: "#e2e8f0" }}
                        formatter={(v: number, n: string, p: any) => [`${v} rows`, `Grade ${p.payload.grade} · ${p.payload.meaning}`]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 space-y-1.5 flex-1">
                  {CONFIDENCE_DISTRIBUTION.map((c) => (
                    <div key={c.grade} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-300">
                        <span className="rack-dot" style={{ color: c.color }} aria-hidden="true" />
                        Grade {c.grade}
                      </span>
                      <span className="mono-readout text-slate-400">{c.count}/{confidenceTotal}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
                  70% of every figure in this dashboard is Grade A — an authoritative direct source, not a model or advocacy estimate.
                </p>
              </ConsolePanel>
            </Reveal>
          </div>
        </section>

        {/* METHODOLOGY */}
        <section id="methodology" className="scroll-mt-20">
          <Reveal>
            <SectionTitle
              icon={BookOpen}
              eyebrow="Methodology"
              title="Eight ways this comparison usually goes wrong"
              sub="Every figure above is annotated with its Metric Type and Boundary specifically to avoid these errors."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {METHODOLOGY.map((m) => (
                <details key={m.issue} className="group console-panel p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between gap-3 cursor-pointer font-bold text-white text-sm sm:text-base">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                      {m.issue}
                    </span>
                    <span className="text-slate-500 group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm">
                    <div>
                      <span className="text-emerald-300 font-semibold text-xs uppercase tracking-wide mono-readout">Correct treatment</span>
                      <p className="text-slate-300">{m.correct}</p>
                    </div>
                    <div>
                      <span className="text-orange-300 font-semibold text-xs uppercase tracking-wide mono-readout">Common error</span>
                      <p className="text-slate-300">{m.error}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ConsolePanel className="p-4 sm:p-6">
                <h3 className="font-bold text-white mb-3">Glossary</h3>
                <dl className="space-y-2.5">
                  {GLOSSARY.map((g) => (
                    <div key={g.term}>
                      <dt className="text-sm font-semibold text-white">{g.term}</dt>
                      <dd className="text-xs text-slate-400 leading-snug">{g.def}</dd>
                    </div>
                  ))}
                </dl>
              </ConsolePanel>
              <ConsolePanel className="p-4 sm:p-6">
                <h3 className="font-bold text-white mb-3">Confidence grades used in this dataset</h3>
                <div className="space-y-2">
                  {CONFIDENCE_GRADES.map((c) => (
                    <div key={c.grade} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
                      <span
                        className="h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-[#05070d] font-bold text-sm mono-readout"
                        style={{ background: c.color }}
                      >
                        {c.grade}
                      </span>
                      <span className="text-sm text-slate-300">{c.meaning}</span>
                    </div>
                  ))}
                </div>
              </ConsolePanel>
            </div>
          </Reveal>
        </section>

        {/* SOURCES */}
        <section id="sources" className="scroll-mt-20">
          <Reveal>
            <SectionTitle icon={Database} eyebrow="Sources" title="Where every number comes from" />
          </Reveal>
          <Reveal delay={100}>
            <ConsolePanel className="p-4 sm:p-6">
              <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="w-full min-w-[640px] text-sm">
                  <caption className="sr-only">Sources for every water-use figure in this dashboard</caption>
                  <thead>
                    <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500 mono-readout">
                      <th scope="col" className="py-2 pr-4">Organization</th>
                      <th scope="col" className="py-2 pr-4">Reference year</th>
                      <th scope="col" className="py-2 pr-4">Used for</th>
                      <th scope="col" className="py-2 pr-4">Quality notes</th>
                      <th scope="col" className="py-2 pr-4">Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOURCES.map((s) => (
                      <tr key={s.url} className="border-b border-white/5">
                        <td className="py-3 pr-4 font-semibold text-white">{s.org}</td>
                        <td className="py-3 pr-4 mono-readout text-slate-300">{s.year}</td>
                        <td className="py-3 pr-4 text-slate-300">{s.use}</td>
                        <td className="py-3 pr-4 text-slate-500 text-xs max-w-[220px]">{s.quality}</td>
                        <td className="py-3 pr-4">
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 text-cyan-300 hover:underline font-semibold text-xs"
                          >
                            View <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ConsolePanel>
          </Reveal>
        </section>

        {/* Closing manifesto */}
        <Reveal>
          <section className="console-panel p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-cyan-600/20 blur-3xl" />
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
              <div className="lg:col-span-3">
                <div className="text-xs uppercase tracking-[0.25em] text-cyan-300 font-bold mb-3 flex items-center gap-2 mono-readout">
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" /> The bottom line
                </div>
                <p className="text-xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
                  Data centers remain a small national water user next to irrigated agriculture —
                  <span className="text-cyan-300"> but local basin stress and potable peak demand can still be material.</span>
                </p>
                <p className="mt-4 text-sm text-slate-400 max-w-xl leading-relaxed">
                  National scale is not the same question as local impact. A facility drawing from a
                  stressed aquifer or a peak-summer grid matters even if the U.S. total looks small.
                </p>
              </div>
              <div className="lg:col-span-2 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mono-readout">Direct, 2023</div>
                  <div className="text-3xl sm:text-4xl font-bold text-white mt-1 mono-readout">17.4B</div>
                  <div className="text-xs text-slate-500 mt-1">gallons</div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mono-readout">+ Power</div>
                  <div className="text-3xl sm:text-4xl font-bold text-cyan-300 mt-1 mono-readout">228.8B</div>
                  <div className="text-xs text-slate-500 mt-1">gallons total</div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mono-readout">Irrigation</div>
                  <div className="text-3xl sm:text-4xl font-bold text-white mt-1 mono-readout">43,070B</div>
                  <div className="text-xs text-slate-500 mt-1">gallons/year</div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mono-readout">USGS data</div>
                  <div className="text-3xl sm:text-4xl font-bold text-cyan-300 mt-1 mono-readout">2015</div>
                  <div className="text-xs text-slate-500 mt-1">latest full national compilation</div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="border-t border-white/10 py-10 mt-4">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 text-center">
          <p className="text-sm text-slate-400 mb-3">
            Sourced from LBNL, USGS, EPA and GCSAA — see the{" "}
            <a href="#sources" className="text-cyan-300 hover:underline font-semibold">
              full source log
            </a>
            . Not a substitute for basin-level or local water-scarcity analysis.
          </p>
          <p className="text-sm text-slate-500">
            Built by{" "}
            <a href="https://x.com/Trace_Cohen" target="_blank" rel="noopener" className="text-cyan-300 hover:underline font-semibold">
              @Trace_Cohen
            </a>
            {" · "}
            <a href="mailto:t@nyvp.com" className="text-cyan-300 hover:underline font-semibold">
              t@nyvp.com
            </a>
            {" · "}
            <a href="https://valueaddvc.com" target="_blank" rel="noopener" className="text-cyan-300 hover:underline font-semibold">
              More dashboards at ValueAddVC.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function SectionTitle({
  icon: Icon,
  eyebrow,
  title,
  sub,
}: {
  icon?: any;
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-5 sm:mb-6">
      {eyebrow && (
        <div className="text-xs uppercase tracking-[0.2em] text-cyan-400 font-semibold mb-2 flex items-center gap-2 mono-readout">
          {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">{title}</h2>
      {sub && <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-3xl">{sub}</p>}
    </div>
  );
}

function ConsolePanel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`console-panel ${className}`}>{children}</div>;
}

function PanelHeader({ label, dot, sub }: { label: string; dot: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between mb-3 flex-wrap gap-1">
      <div className="flex items-center gap-2">
        <span className={`rack-dot ${dot}`} aria-hidden="true" />
        <span className="text-xs mono-readout text-slate-400 tracking-wider">{label}</span>
      </div>
      {sub && <span className="text-[10px] text-slate-500">{sub}</span>}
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
