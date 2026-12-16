const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;
const pf = (f) => img(`portfolio/${f}`);

/* All wording below is taken from the supplied Projects Website Content (ATG-02) document. */
export const portfolioPage = {
  hero: { image: img("hero.jpg"), title: "Our Portfolio", subtitle: "Mineral exploration in Saudi Arabia" },
  lead: {
    text: "Al Tasnim Gulf is advancing two exploration projects in Saudi Arabia’s Qassim Region. We are evaluating gold at Darat Al Jibu and Abraq Shawfan, and silver and zinc at Bi’r Al Jimalah.",
    btns: [{ label: "Explore our projects", to: "pf-s1" }, { label: "ATG-02 dashboard", to: "pf-dash" }],
  },

  licences: {
    eyebrow: "Projects & licences",
    title: "Our two Qassim projects cover 361.05 km² across four blocks",
    sub: "Five further blocks covering approximately 407 km² are at an earlier stage in the licensing process.",
    stats: [
      { n: 2, l: "exploration projects" },
      { n: 361.05, d: 2, u: "km²", l: "across four blocks" },
      { n: 407, pre: "≈", u: "km²", l: "five further blocks" },
      { n: 6, l: "minerals of interest" },
    ],
    tabs: [
      { name: "Round 9 projects in Qassim", meta: "4 blocks · 361.05 km²", status: "Licence issuance pending" },
      { name: "Round 10 selections", meta: "5 blocks · ≈407 km²", status: "Awaiting award letters" },
      { name: "Round 11 prequalification", meta: "Excluded from totals", status: "Announcement pending" },
    ],
    r9: {
      text: "Al Tasnim Gulf received award letters for both projects and submitted four Class A exploration licence applications. Licence issuance was pending on 3 December 2026.",
      card: { big: "4", title: "Class A exploration licence applications", tag: "Pending", date: "3 Dec 2026" },
      blocks: [
        { id: "NS-62", a: "ATG-01", b: "Darat Al Jibu", km: 89.85 },
        { id: "NS-164", a: "ATG-02A", b: "Reconnaissance area", km: 90.38 },
        { id: "NS-165", a: "ATG-02B", b: "Bi’r Al Jimalah", km: 90.37 },
        { id: "NS-180", a: "ATG-02C", b: "Abraq Shawfan", km: 90.45 },
      ],
    },
    r10: {
      big: "≈407 km²", label: "Five additional blocks",
      text: "Al Tasnim Gulf was selected for five additional blocks in Round 10. As of 3 December 2026, we were awaiting formal award letters.",
      blocks: [
        { id: "NS-289", name: "Qassim", km: 82 },
        { id: "NS-290", name: "Qassim", km: 80 },
        { id: "NS-291", name: "Qassim", km: 90 },
        { id: "NS-308", name: "Madinah–Riyadh boundary", km: 100 },
        { id: "ND-52", name: "Riyadh", km: 55 },
      ],
    },
    r11: [
      { t: "Announcement pending", p: "At the same date, the Round 11 prequalification announcement was pending." },
      { t: "Excluded from totals", p: "The totals exclude this round." },
    ],
    minerals: {
      title: "Minerals of interest",
      text: "Our exploration interests span gold, silver, copper, zinc, tungsten and tin. Gold at Abraq Shawfan and silver and zinc at Bi’r Al Jimalah are the first priorities for ATG-02.",
      legend: ["First priorities for ATG-02", "Other minerals of interest"],
      items: [
        { s: "Au", z: 79, n: "Gold", pr: "ATG-02 priority · Abraq Shawfan" },
        { s: "Ag", z: 47, n: "Silver", pr: "ATG-02 priority · Bi’r Al Jimalah" },
        { s: "Cu", z: 29, n: "Copper" },
        { s: "Zn", z: 30, n: "Zinc", pr: "ATG-02 priority · Bi’r Al Jimalah" },
        { s: "W", z: 74, n: "Tungsten" },
        { s: "Sn", z: 50, n: "Tin" },
      ],
    },
  },

  profiles: {
    eyebrow: "Project profiles",
    title: "Our exploration projects in Qassim",
    atg1: {
      kicker: "ATG-01", name: "Darat Al Jibu", tag: "Gold · Block NS-62",
      image: img("intro-2.jpg"),
      stats: [["89.85 km²", "Block area"], ["≈65 km", "West of Ar Rass"], ["339", "Air-core holes"]],
      lead: "Gold exploration in block NS-62, covering 89.85 km².",
      text: "Darat Al Jibu lies about 65 km west of Ar Rass. Earlier explorers drilled 339 air-core holes and 22 reverse-circulation holes. They concentrated the reverse-circulation drilling in two areas, but soil surveys also detected gold farther afield.",
      steps: [
        { k: "T1", t: "South · T1 and north-central · T2", p: "In the south (T1), elevated gold in soil coincides with gold reported in earlier drilling. Here and in the north-central area (T2), our first step is to locate the old drill holes and map fractures and the boundaries between rock types." },
        { k: "+", t: "Beyond T1 and T2", p: "Beyond T1 and T2, we plan to compare soil samples with the rock beneath them. We want to understand whether the gold comes from local bedrock or whether erosion carried it from elsewhere." },
      ],
    },
    atg2: {
      kicker: "ATG-02", name: "Abraq Shawfan and Bi’r Al Jimalah",
      text: "ATG-02 spans three adjoining blocks covering 271.20 km². Our geologists are pursuing gold at Abraq Shawfan and silver and zinc at Bi’r Al Jimalah. We are also evaluating two new targets.",
      dash: "ATG-02 exploration dashboard",
      rows: [
        { t: "Historical records", s: [["1,814", "Soil samples"], ["770", "Air-core holes"], ["52", "Reverse-circulation holes"], ["822", "Total holes"]] },
        { t: "ATG mapping", s: [["271.1 km²", "Area mapped"], ["7", "Satellite acquisitions"], ["4", "3D magnetic inversion models"], ["152", "Product layers"]] },
      ],
      caption: "ATG combines historical records with satellite imagery and 3D magnetic inversion models.",
      targets: [
        { n: "Abraq Shawfan (T1)", s: "First priority · gold", p: "Gold-bearing quartz veins make this 1.4 km² area our first priority. We have proposed three 150 m diamond core holes, totalling 450 m, to verify earlier gold results and trace the veins at depth.", st: [["1.4 km²", "Target area"], ["3 × 150 m", "Diamond core holes"], ["450 m", "Total proposed"]], badge: "First priority" },
        { n: "Bi’r Al Jimalah", s: "Silver · zinc", p: "Earlier drilling encountered silver and zinc together. We are comparing drill logs to trace these zones between holes. Our review also covers historical tungsten records for Bir Jamila." },
        { n: "Eastern corridor (T2) and southwest (T3)", s: "Reverse-circulation review", p: "We are reviewing 26 inclined reverse-circulation holes in the 2.0 km² eastern corridor and assessing a possible extension over 2.2 km² to the southwest.", st: [["26", "Inclined RC holes"], ["2.0 km²", "Eastern corridor"], ["2.2 km²", "Possible extension"]] },
        { n: "Mahafir ar Radam", s: "Magnetic contact", p: "A change in magnetic response near a mapped rock boundary gives our geologists a starting point to trace quartz veins along the contact." },
        { n: "Nearby Baid al Jimalah", s: "Tungsten · tin · base metals", p: "Historical studies describe tungsten and tin in altered granite in the west. In the east, quartz veins host copper, lead, zinc and silver." },
      ],
    },
  },

  remote: {
    eyebrow: "ATG-02 remote sensing and terrain",
    title: "How satellite maps guide our fieldwork",
    text: "The ATG-02 atlas combines satellite imagery from 2003 to 2026 with a 15 m terrain model. Its 152 products include 146 raster maps, four vector layers and two charts.",
    maps: [
      { f: pf("map-1.jpg"), sat: "Sentinel-2 (20 m)", n: "Natural colour" },
      { f: pf("map-2.jpg"), sat: "ASTER (30 m)", n: "Mica and clay indicators" },
      { f: pf("map-3.jpg"), sat: "Landsat 9 (30 m)", n: "Clay, sulphate and mica" },
      { f: pf("map-4.jpg"), sat: "Landsat 9 (30 m)", n: "Mineral groups" },
      { f: pf("map-5.jpg"), sat: "EMIT (60 m)", n: "Mg–OH and carbonate" },
      { f: pf("map-6.jpg"), sat: "Terrain model (15 m)", n: "Linear terrain features" },
    ],
    counts: [[146, "raster maps"], [4, "vector layers"], [2, "charts"]],
    tabs: [
      { name: "What the maps show", sub: "Sentinel-2, Landsat 9, ASTER, EMIT", paras: ["In the east, a pale channel on Sentinel-2 imagery follows a band of stronger response on the Landsat 9 clay, sulphate and mica map. Sampling across both banks can test whether the signal extends into exposed rock.", "In the southwest, ASTER highlights a broader area where field teams can compare rock samples from the centre and edges. EMIT adds detail on mineral absorption features where coverage overlaps."], thumbs: [0, 2] },
      { name: "Looking below the surface", sub: "3D magnetic models, terrain and colours", paras: ["We built four 3D magnetic inversion models from Saudi Geological Survey airborne magnetic data. We also lit a digital terrain model from eight directions to trace surface features. On NS-164, we are comparing the maps with surface samples to select sites for fieldwork.", "Warm colours on the clay and mica maps show stronger responses. Dark stripes on the EMIT map mark data gaps. Field sampling will help identify the minerals responsible."], thumbs: [5, 4] },
    ],
    source: "ATG-02 Remote Sensing & Terrain Technical Atlas, 5 December 2026, figures 146, 8, 121, 99, 79 and 39.",
  },

  further: {
    eyebrow: "Further exploration and local engagement",
    title: "Round 10 exploration areas and field activities",
    text: "Our Round 10 selections cover approximately 407 km². The first task is to check each block boundary against earlier surveys and identify which areas warrant a field visit.",
    total: "≈407 km²", totalLabel: "Five Round 10 blocks",
    areas: [
      { name: "Qassim", km: 252, chips: ["NS-289", "NS-290", "NS-291"], p: "NS-289, NS-290 and NS-291 cover approximately 252 km² together. We plan to compare geological maps and past sampling across the three blocks to trace features that cross their boundaries.", c: "#f7841f" },
      { name: "Madinah and Riyadh", km: 100, chips: ["NS-308"], p: "NS-308 spans approximately 100 km² across the regional boundary. We will bring the maps and survey records for both sides together before selecting areas for closer study.", c: "#2a47a5" },
      { name: "Riyadh", km: 55, chips: ["ND-52"], p: "ND-52 covers approximately 55 km² in the southern part of the portfolio. We will review the available geological and exploration records to identify gaps in survey coverage.", c: "#0b1b4b" },
    ],
    field: {
      title: "ATG-02 fieldwork at Abraq Shawfan", text: "On 5 December 2026, a reconnaissance team documented rock exposures and a historical drill hole at Abraq Shawfan. These reference points help our geologists match early drilling records to features they can locate on the ground.", badge: "5 Dec 2026",
      photos: [
        { f: pf("field-1.jpg"), c: "Surface rocks" },
        { f: pf("field-2.jpg"), c: "Weathered outcrop" },
        { f: pf("field-3.jpg"), c: "Hand sample" },
        { f: pf("field-4.jpg"), c: "Historical drill hole" },
      ],
      sub: "Abraq Shawfan",
      caption: "Surface rocks, weathered outcrop, hand sample and historical drill hole at Abraq Shawfan.",
    },
    community: {
      title: "Working with local communities",
      bases: [["Al Fawwarh", "Darat Al Jibu · ATG-01"], ["Al Aqir", "ATG-02 · about 10 km from Abraq Shawfan and Baid al Jimalah"]],
      text: "We have selected Al Fawwarh as the field base for Darat Al Jibu and Al Aqir for ATG-02. Al Aqir is about 10 km from Abraq Shawfan and Baid al Jimalah. The village government center in Al Aqir will be the main contact for residents who want to discuss field visits and site access with the project team.",
    },
    holes: { title: "Designing the first verification holes", text: "At Abraq Shawfan, our geologists will map the orientation of quartz veins and check historical drill sites before finalising the proposed holes. Drilling near selected earlier holes would let us compare new core samples directly with the original records.", note: "Drilling is subject to licence issuance, site access and technical approval. The historical data and satellite maps guide exploration. Any mineral resource estimate would require further testing and verification." },
  },

  logos: {
    eyebrow: "Selected references",
    title: "Clients and partners across key industries",
    items: [
      { n: "Al Hadeetha Resources", s: "Al Tasnim: mining, infrastructure and plant" },
      { n: "Petrofac", img: pf("logo-petrofac.png"), s: "Petrofac" },
      { n: "Oman Mining Company", s: "Al Tasnim: contract mining" },
      { n: "SAIPEM", img: pf("logo-saipem.png"), s: "SAIPEM" },
      { n: "Al Jood Natural Resources", s: "ASAS: quarry blasting" },
    ],
  },
};
