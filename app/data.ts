// Source: LBNL 2024 U.S. Data Center Energy Usage Report; USGS Circular 1441 (2015);
// GCSAA 2020 Water Use Survey; EPA WaterSense; USDA ERS. Full citations in Source_Log below.

export type MetricType = "Consumption" | "Withdrawal" | "Applied irrigation";

export const DC_HEADLINE = {
  direct2023BGal: 17.4,
  totalFootprint2023BGal: 228.8,
  indirect2023BGal: 211.3,
  direct2014BGal: 5.6,
  hyperscale2028LowBGal: 15.9,
  hyperscale2028HighBGal: 32.8,
};

export const DC_SCENARIOS = [
  { year: "2014", label: "Direct onsite", bGal: 5.6, boundary: "Direct onsite", status: "Historical" },
  { year: "2023", label: "Direct onsite", bGal: 17.4, boundary: "Direct onsite", status: "Current" },
  { year: "2023", label: "+ Power generation", bGal: 228.8, boundary: "Direct + power", status: "Calculated total" },
  { year: "2028 (low)", label: "Hyperscale direct", bGal: 15.9, boundary: "Hyperscale onsite only", status: "Projection" },
  { year: "2028 (high)", label: "Hyperscale direct", bGal: 32.8, boundary: "Hyperscale onsite only", status: "Projection" },
];

// Master national comparison benchmarks — Annual Billion Gallons, tagged by Metric Type
// so the chart never flattens withdrawal/consumption/applied-irrigation into one series.
export const COMPARISON_BENCHMARKS: {
  label: string;
  sector: string;
  bGal: number;
  metricType: MetricType;
  compatibility: string;
  note: string;
  color: string;
}[] = [
  {
    label: "Thermoelectric power",
    sector: "Energy",
    bGal: 48545,
    metricType: "Withdrawal",
    compatibility: "Poor — high return flows",
    note: "133 Bgal/day withdrawn for cooling; most water is returned to the source, so this vastly overstates true consumption.",
    color: "#f97316",
  },
  {
    label: "Crop & pasture irrigation",
    sector: "Agriculture",
    bGal: 43070,
    metricType: "Withdrawal",
    compatibility: "Imperfect — withdrawal vs consumption",
    note: "118 Bgal/day. The viral chart's largest bar. National scale dwarfs data centers, but the accounting basis differs from a consumption figure.",
    color: "#22c55e",
  },
  {
    label: "Public water supply",
    sector: "Municipal",
    bGal: 14235,
    metricType: "Withdrawal",
    compatibility: "Imperfect — withdrawal vs consumption",
    note: "39 Bgal/day withdrawn by utilities; includes residential, commercial and some industrial customers.",
    color: "#0ea5e9",
  },
  {
    label: "Residential outdoor use",
    sector: "Residential",
    bGal: 2920,
    metricType: "Withdrawal",
    compatibility: "Moderate",
    note: "8 Bgal/day, mostly landscape irrigation. Broader than lawns alone; mostly potable freshwater.",
    color: "#38bdf8",
  },
  {
    label: "Household leaks",
    sector: "Residential",
    bGal: 900,
    metricType: "Withdrawal",
    compatibility: "Moderate",
    note: "EPA estimate of potable water wasted annually through plumbing leaks — comparable as a use/waste figure, not a withdrawal inventory.",
    color: "#0284c7",
  },
  {
    label: "Livestock",
    sector: "Agriculture",
    bGal: 730,
    metricType: "Withdrawal",
    compatibility: "Imperfect",
    note: "Direct animal & facility water only — excludes feed-crop irrigation, the dominant livestock water footprint.",
    color: "#16a34a",
  },
  {
    label: "Golf course irrigation",
    sector: "Recreation",
    bGal: 549.5,
    metricType: "Applied irrigation",
    compatibility: "Moderate",
    note: "1.68M acre-feet applied, 21% from recycled water. Applied water is gross delivery, not necessarily consumptive use.",
    color: "#eab308",
  },
  {
    label: "Data centers — direct + power",
    sector: "Data centers",
    bGal: 228.8,
    metricType: "Consumption",
    compatibility: "Calculated total",
    note: "Direct onsite consumption plus the water consumed at power plants generating electricity for U.S. data centers.",
    color: "#0891b2",
  },
  {
    label: "Data centers — direct onsite",
    sector: "Data centers",
    bGal: 17.4,
    metricType: "Consumption",
    compatibility: "Accurate, narrow boundary",
    note: "LBNL's headline 2023 figure — the one used in the viral chart. Excludes electricity-generation water.",
    color: "#06b6d4",
  },
];

export const METHODOLOGY = [
  {
    issue: "Withdrawal vs consumption",
    correct: "Keep as separate series or a toggle.",
    error: "Calling all withdrawals “water used.”",
  },
  {
    issue: "Direct vs indirect",
    correct: "Display onsite and power-generation water separately.",
    error: "Adding indirect water when discussing a city’s utility demand.",
  },
  {
    issue: "Fresh/potable vs recycled/saline",
    correct: "Show water quality and source.",
    error: "Treating one gallon of reclaimed water as equal to one gallon of potable water.",
  },
  {
    issue: "National vs local",
    correct: "Use national totals for scale and basin-level data for scarcity.",
    error: "Concluding a small national share means zero local impact.",
  },
  {
    issue: "Annual vs peak",
    correct: "Track annual gallons and peak-day capacity.",
    error: "Ignoring summer peak demand and infrastructure buildout.",
  },
  {
    issue: "Reported vs modeled",
    correct: "Mark modeled totals and list assumptions.",
    error: "Presenting acreage × water-duty estimates as measured use.",
  },
  {
    issue: "Year mismatch",
    correct: "Retain reference year and label trend assumptions.",
    error: "Combining 2015 USGS, 2020 golf and 2023 data-center figures without labels.",
  },
  {
    issue: "Green water",
    correct: "Exclude rainfall from blue-water scarcity analysis unless explicitly selected.",
    error: "Using full water-footprint estimates against utility withdrawals.",
  },
];

export const SOURCES = [
  {
    org: "Lawrence Berkeley National Laboratory",
    year: 2024,
    use: "Data-center direct water, WUE and projections",
    quality: "Primary federal-lab report; modeled national estimates.",
    url: "https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf",
  },
  {
    org: "U.S. Geological Survey",
    year: 2015,
    use: "National withdrawal categories",
    quality: "Best comprehensive category benchmark, but reference year is old.",
    url: "https://pubs.usgs.gov/publication/cir1441",
  },
  {
    org: "Golf Course Superintendents Association of America",
    year: 2020,
    use: "Golf applied water and irrigated acreage",
    quality: "Industry survey with transparent methodology; applied irrigation, not consumption.",
    url: "https://www.gcsaa.org/docs/default-source/environment/22_waterreport_web.pdf",
  },
  {
    org: "U.S. EPA",
    year: 2025,
    use: "Residential outdoor use",
    quality: "National public-education estimate; category is broader than lawns.",
    url: "https://www.epa.gov/watersense/outdoors",
  },
  {
    org: "U.S. EPA",
    year: 2026,
    use: "Household leak estimate",
    quality: "Rounded national estimate.",
    url: "https://www.epa.gov/watersense/statistics-and-facts",
  },
  {
    org: "USDA ERS",
    year: 2022,
    use: "Irrigated acreage",
    quality: "Authoritative Census of Agriculture summary.",
    url: "https://www.ers.usda.gov/topics/farm-practices-management/irrigation-water-use",
  },
];

export const CONFIDENCE_GRADES = [
  { grade: "A", meaning: "Authoritative direct source", color: "#10b981" },
  { grade: "B", meaning: "Authoritative modeled/derived", color: "#0ea5e9" },
  { grade: "C", meaning: "Illustrative or geography-specific assumption", color: "#f59e0b" },
  { grade: "D", meaning: "Advocacy/unclear methodology", color: "#ef4444" },
];

export const GLOSSARY = [
  { term: "Withdrawal", def: "Water removed from a surface-water or groundwater source. It may later be returned." },
  { term: "Consumption", def: "Water not returned to the immediate watershed, usually because of evaporation or incorporation into products." },
  { term: "Applied irrigation", def: "Gross water delivered to a field, lawn or golf course. Includes consumptive use plus runoff, drainage and delivery losses." },
  { term: "Direct onsite", def: "Water used at the facility itself." },
  { term: "Indirect electricity", def: "Water consumed at power plants that generate electricity used by the facility." },
];

// Build-up: how the 228.8B "total footprint" figure is actually assembled.
export const FOOTPRINT_BUILDUP = [
  { segment: "Direct onsite", bGal: 17.4, color: "#22d3ee" },
  { segment: "Indirect · power generation", bGal: 211.3, color: "#fb923c" },
];

// Freakonomics reframes — derived directly from the Comparison_Ratios sheet's
// multipliers, just told as a sentence instead of a bar.
export const FREAKONOMICS: {
  stat: string;
  headline: string;
  detail: string;
  tone: "cyan" | "orange" | "amber" | "emerald";
}[] = [
  {
    stat: "3.9×",
    headline: "Leaky faucets waste more water than every data center in America.",
    detail:
      "EPA estimates 900B gal/year lost to household plumbing leaks — 3.9× the entire direct-plus-power operational footprint of U.S. data centers (228.8B gal).",
    tone: "cyan",
  },
  {
    stat: "188×",
    headline: "One irrigated almond orchard outweighs the whole data-center industry.",
    detail:
      "Crop irrigation withdraws 43,070B gal/year nationally — 188× the data-center total footprint, even before accounting for withdrawal-vs-consumption differences.",
    tone: "emerald",
  },
  {
    stat: "212×",
    headline: "Keeping the lights on (all of them) costs more water than keeping servers cool.",
    detail:
      "Thermoelectric power plants withdraw 48,545B gal/year for cooling — most of it returned to the source, but still 212× the DC total on a withdrawal basis.",
    tone: "orange",
  },
  {
    stat: "62×",
    headline: "Your tap water utility moves 62× more water than data centers consume.",
    detail: "Public water suppliers withdraw 14,235B gal/year to serve households, businesses and some industry.",
    tone: "cyan",
  },
  {
    stat: "2.4×",
    headline: "Golf courses still out-consume data centers, recycled water and all.",
    detail:
      "549.5B gal/year of applied irrigation on golf courses — 21% from recycled sources — is still 2.4× the DC total footprint.",
    tone: "amber",
  },
  {
    stat: "12.8×",
    headline: "Lawns and landscaping beat data centers by an order of magnitude.",
    detail: "Residential outdoor use — mostly landscape irrigation — runs 2,920B gal/year, 12.8× the DC total footprint.",
    tone: "emerald",
  },
];

// Irrigation intensity — acre-feet applied per acre per year. Normalizing by land
// area is the angle the raw totals hide: alfalfa alone runs ~2× the national average.
export const IRRIGATION_INTENSITY = [
  { label: "National cropland average", acreFeetPerAcre: 2.09, grade: "A", note: "USGS national average, 63.5M irrigated acres." },
  { label: "Golf course (gross applied)", acreFeetPerAcre: 1.62, grade: "A", note: "1.68M acre-feet over 1.04M irrigated acres; includes 21% recycled." },
  { label: "Alfalfa (California example)", acreFeetPerAcre: 4.1, grade: "C", note: "DWR planning example — illustrative, not a national average." },
];

// Not all golf-course water is equal — the quality-of-water axis the totals hide.
export const GOLF_WATER_SPLIT = [
  { label: "Potable / well / pond", pct: 79, color: "#38bdf8" },
  { label: "Recycled", pct: 21, color: "#22d3ee" },
];

// Confidence-grade distribution across all 30 benchmark rows in the source dataset —
// a data-quality instrument, same spirit as an uptime/error-rate panel.
export const CONFIDENCE_DISTRIBUTION = [
  { grade: "A", count: 21, meaning: "Authoritative direct source", color: "#10b981" },
  { grade: "B", count: 8, meaning: "Authoritative modeled/derived", color: "#38bdf8" },
  { grade: "C", count: 1, meaning: "Illustrative assumption", color: "#f59e0b" },
  { grade: "D", count: 0, meaning: "Advocacy/unclear methodology", color: "#ef4444" },
];

// Illustrative unit conversions — plain arithmetic on the sourced totals above,
// not new sourced facts. Uses EPA's commonly-cited ~300 gal/household/day average
// and the standard Olympic pool volume (660,000 gal) purely as intuition pumps.
export const UNIT_CONVERSIONS = {
  disclaimer: "Illustrative arithmetic on the sourced totals above — not new sourced estimates.",
  householdGalPerYear: 109500,
  poolGal: 660000,
  rows: [
    { label: "Data centers — direct onsite", bGal: 17.4 },
    { label: "Data centers — direct + power", bGal: 228.8 },
    { label: "Household leaks (national)", bGal: 900 },
    { label: "Golf course irrigation", bGal: 549.5 },
  ],
};
