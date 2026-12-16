const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

export const projectsPage = {
  hero: {
    image: img("hero.jpg"),
    title: "Projects",
    subtitle: "Built for production. Proven in Oman.",
  },
  intro: {
    eyebrow: "Projects",
    title: "Mining Infrastructure Built for Production",
    paras: [
      "A mine can only produce at its planned rate if the plant, roads and supporting systems are ready for it. Al Tasnim builds that infrastructure as well as mining the ore. At Al Hadeetha, we acted as main contractor for the civil, plant and infrastructure works, taking the project from construction through to a working processing plant.",
      "Having one contractor responsible for construction and mining means the infrastructure is designed and built around how the mine will actually operate. There are fewer handovers between teams, and the people who build the site understand what it needs to run.",
    ],
    image: img("pit.jpg"),
    chip: { big: "1 Mtpa", small: ["Processing plant", "delivered, 2024"] },
  },
  scope: {
    title: "Our Project Development Scope",
    items: [
      { t: "Civil works", p: "The foundations and civil works that support plant operations. Everything built on top of a processing plant depends on sound groundwork, so this stage sets the base for the rest of the project." },
      { t: "Structural and mechanical installation", p: "Structural steelwork and equipment installation. We erect the steel frameworks and install the mills, conveyors and other process equipment that make up a working plant." },
      { t: "Electrical and instrumentation", p: "Power, control and instrumentation for plant operations. These systems supply electricity to the plant and provide the control and monitoring that keep it running reliably." },
      { t: "Piping", p: "Pipework connecting process and site systems. Piping links the different parts of the plant and the wider site so that materials and process flows move where they need to go." },
      { t: "Tailings storage and access roads", p: "Infrastructure that supports daily mine operations. Tailings storage and access roads are essential to everyday running, and building them as part of the project helps the whole site work together." },
    ],
  },
  plant: {
    title: "Case Studies",
    sub: "Al Hadeetha Copper Processing Plant",
    image: img("hero-2.jpg"),
    details: [
      { k: "Project", v: "Al Hadeetha Copper & Gold Mine, Oman" },
      { k: "Our role", v: "Main contractor for civil, plant and infrastructure works" },
      { k: "Delivered", v: "A 1 Mtpa processing plant" },
      { k: "Construction completed", v: "2024" },
    ],
    para: "At Al Hadeetha, Al Tasnim built the infrastructure that the mine relies on, including the 1 Mtpa processing plant. Construction was completed in 2024. This work sits alongside our contract mining at the same site, where we have operated the mine since development. One partner has been involved from the early construction stage through to production.",
    glanceTitle: "Project Development at a Glance",
    glance: [
      { n: 1, suffix: " Mtpa", l: "processing plant delivered at Al Hadeetha" },
      { n: 2024, l: "construction completed" },
      { text: "Main contractor", l: "for civil, plant and infrastructure works" },
    ],
    ref: "Reference: Al Tasnim general construction works, contract Al Hadeetha JV Copper-Gold project.",
  },
  track: {
    title: "Track Record",
    sub: "What we have already delivered",
    lead: "Capability is easiest to judge by what has already been delivered. Our track record covers two areas: metal mining, and industrial minerals and quarrying, where our partner ASAS applies specialist drilling and blasting expertise. Together they show a team that can run a mine from development to production, operate crushing plants, and blast safely close to people and structures.",
    more: [
      { t: "Metal Mining: Contract Mining at Scale in Oman", p: "Metal mining is demanding. It needs sound planning, a dependable fleet and the discipline to deliver steady production over many years. Al Tasnim has taken on this work at two major projects in Oman, Al Hadeetha Copper & Gold Mine and the OMCO Block 4 Copper Project, covered in the tabs below." },
      { t: "Industrial Minerals: Quarry Operations and Specialist Blasting", p: "Beyond metal mining, we operate our own crushing plants and support some of Oman's quarries with drilling and blasting through ASAS. Our work here supplies the materials the construction industry depends on." },
    ],
    tabs: [
      {
        name: "Al Hadeetha Copper & Gold Mine",
        image: img("services-t.jpg"),
        chip: { big: "23 Mt", small: ["mined to date at", "Al Hadeetha"] },
        meta: [["Location", "Al Wash-hi, Al Mudhaibi, Oman"], ["Commodities", "Base and precious metals"]],
        p1: "Al Hadeetha is a long-term partnership that has taken the mine from development to production. To date we have mined 23 Mt.",
        kp: [["Contract term", "10 years"], ["Contract volume", "62 Mt"], ["Production", "3,000 t/day of ore at a 1:5 strip ratio"]],
        lead: "Integrated delivery in practice.",
        p2: "At Al Hadeetha, Al Tasnim has operated the mine since development and delivered its infrastructure and 1 Mtpa processing plant. The result is 3,000 tonnes per day of ore production at a 1:5 strip ratio. Instead of coordinating separate contractors for the mine, the infrastructure and the plant, the client worked with one partner responsible for bringing these elements together.",
      },
      {
        name: "OMCO Block 4 Copper Project",
        image: img("intro-2.jpg"),
        chip: { big: "4.5 Mt", small: ["mined to date at", "OMCO Block 4"] },
        meta: [["Location", "Lasail and Al Baydha, Sohar and Liwa, Oman"], ["Commodities", "Base metals"], ["Our role", "Mining contractor"]],
        p1: "At OMCO Block 4 we worked as the mining contractor across the project's copper operations in the Sohar and Liwa area, mining 4.5 Mt under a 14 Mt contract.",
        kp: [["Contract term", "4 years"], ["Contract volume", "14 Mt"], ["Mined to date", "4.5 Mt"], ["Status", "On hold"]],
      },
    ],
  },
};
