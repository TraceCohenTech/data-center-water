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
