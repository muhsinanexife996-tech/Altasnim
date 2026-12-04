const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

export const servicesHero = {
  image: img("hero.jpg"),
  title: "Services",
  subtitle: "Contract mining across the mine life",
};

export const servicesOverview = {
  eyebrow: "What we do",
  titleLines: ["One Operational Partner.", "Comprehensive Mining Solutions."],
  image: img("pit.jpg"),
  tag: "Open-pit mining",
  lead:
    "Al Tasnim Gulf provides integrated contract mining solutions covering mine establishment, development, production and responsible closure. Combining experienced operational teams, extensive equipment resources and disciplined project management, we support mine owners in achieving their production objectives while optimizing operating costs, maintaining safety and ensuring consistent operational performance.",
  paragraphs: [],
};

/* Contract mining accordion (sits between the 3 cards and the blue process section) */
export const contractMining = {
  lead:
    "Our services can be structured around individual mining activities or comprehensive mine operating contracts, providing clients with the flexibility and accountability required throughout the mine life cycle.",
  items: [
    { t: "Mine Establishment and Development", p: [
      "We undertake site preparation, initial earthworks, overburden removal, mine access development and the establishment of essential operational infrastructure.",
      "Our approach ensures that mine development activities are coordinated with approved mine designs, production schedules and long-term operational requirements." ] },
    { t: "Mine Planning and Grade Control", p: [
      "Effective mining begins with effective planning. We support the preparation and implementation of production plans and schedules aligned with geological models, approved mine designs, ore quality requirements and processing plant demand.",
      "Through coordinated grade control activities and operational monitoring, we help minimize ore loss and dilution, maintain consistent feed quality and maximize the commercial value of extracted mineral resources." ] },
    { t: "Open-Pit Mining", p: [
      "Our open-pit mining capabilities encompass ore and waste extraction, overburden removal, bench development and production operations.",
      "We execute mining activities in accordance with approved mine plans, maintaining operational discipline, production efficiency and compliance with applicable safety and environmental requirements." ] },
    { t: "Loading and Hauling", p: [
      "We deploy loading and haulage fleets matched to each project\u2019s production requirements, geological conditions, haul distances and operational objectives.",
      "Through appropriate equipment selection, fleet management and continuous performance monitoring, we seek to optimize cycle times, maximize equipment utilization and reduce material movement costs while maintaining safe and reliable operations." ] },
    { t: "Haul Roads, Waste Dumps and Stockpiles", p: [
      "We develop and maintain haul roads, waste dumps, ore stockpiles and associated operational infrastructure throughout the mine life.",
      "Effective infrastructure management supports safe equipment movement, reduced equipment wear, improved productivity and consistent production performance. Waste and ore placement activities are coordinated with approved mine plans and material management requirements." ] },
    { t: "Fleet Management and Operational Optimization", p: [
      "Our approach combines equipment selection, preventive maintenance, operational monitoring and workforce management to maximize fleet availability and productivity.",
      "By continuously reviewing operational performance, we identify opportunities to improve equipment utilization, reduce downtime, optimize fuel consumption and enhance overall mining efficiency." ] },
    { t: "Rehabilitation and Responsible Mine Closure", p: [
      "We integrate environmental responsibility into mining operations through progressive rehabilitation, land restoration and responsible mine closure activities.",
      "Rehabilitation works are undertaken in accordance with approved environmental management and closure plans, supporting long-term land stability, environmental protection and responsible resource development." ] },
  ],
};

export const serviceCards = [
  { no: "01", icon: "safe", title: "Safe operations", text: "Safety-first planning and supervision on every shift, every site." },
  { no: "02", icon: "focus", title: "Production focused", text: "Fleets, people and plans aligned to tonnage and grade targets." },
  { no: "03", icon: "life", title: "Full life-cycle support", text: "From first blast to final rehabilitation, one partner across the mine life." },
];

export const processIntro = {
  eyebrow: "Our process",
  title: "Our contract mining process",
  sub: contractMining.lead,
};

// One short line under each title; the full text comes from contractMining.items.
const stepShort = [
  "Site preparation, earthworks and mine access.",
  "Production plans aligned to geology and ore quality.",
  "Ore and waste extraction to the approved mine plan.",
  "Fleets matched to production needs.",
  "Roads, dumps and stockpiles built and maintained.",
  "Higher availability, productivity and efficiency.",
  "Progressive rehabilitation and responsible closure.",
];

// x / y = position on the wave (%). pos "dn" = label below, "up" = label above
export const processSteps = contractMining.items.map((it, i) => ({
  n: i + 1,
  x: +(9.5 + 13.5 * i).toFixed(1),
  y: i % 2 ? 36.2 : 60.3,
  pos: i % 2 ? "up" : "dn",
  t: it.t,
  d: stepShort[i],
  p: it.p,
}));

export const processStats = [
  { value: 62, decimals: 0, unit: "Mt", label: "Contract volume at Al Hadeetha" },
  { value: 27.5, decimals: 1, unit: "Mt", label: "Mined across two metal mining contracts" },
  { value: 25000, decimals: 0, unit: "m³/day", label: "Daily fleet capacity, ore and waste" },
];