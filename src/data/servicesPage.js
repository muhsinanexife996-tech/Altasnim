const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

export const servicesHero = {
  image: img("hero.jpg"),
  title: "Services",
  subtitle: "Contract mining across the mine life",
};

export const servicesOverview = {
  eyebrow: "What we do",
  title: "Overview",
  image: img("pit.jpg"),
  tag: "Open-pit mining",
  lead:
    "A complete contract mining solution that covers planning, extraction, material movement, infrastructure and closure — delivering safe, reliable and efficient production across the mine life.",
  paragraphs: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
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
  sub: "Five connected stages from planning to closure",
};

// x / y = position on the wave (%). pos "dn" = label below, "up" = label above
export const processSteps = [
  { n: 1, x: 14, y: 60.3, pos: "dn", t: "Haul roads, dumps & stockpiles", d: "Roads, dumps and stockpiles built and maintained." },
  { n: 2, x: 30.6, y: 36.2, pos: "up", t: "Mine planning & grade control", d: "Production plans and schedules aligned with ore quality targets." },
  { n: 3, x: 50, y: 60.3, pos: "dn", t: "Loading and hauling", d: "Loading and haulage fleets matched to production needs." },
  { n: 4, x: 69.3, y: 36.2, pos: "up", t: "Open-pit mining", d: "Ore and waste extraction to the agreed mine plan." },
  { n: 5, x: 85.9, y: 60.3, pos: "dn", t: "Rehabilitation and closure", d: "Site rehabilitation for responsible mine closure." },
];

export const processStats = [
  { value: 62, decimals: 0, unit: "Mt", label: "Contract volume at Al Hadeetha" },
  { value: 27.5, decimals: 1, unit: "Mt", label: "Mined across two metal mining contracts" },
  { value: 25000, decimals: 0, unit: "m³/day", label: "Daily fleet capacity, ore and waste" },
];