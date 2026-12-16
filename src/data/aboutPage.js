const img = (f) => `${import.meta.env.BASE_URL}images/about/${f}`;

export const aboutPage = {
  hero: {
    image: img("banner.jpg"),
    title: "About Us",
    subtitle: "",
  },
  intro: {
    title: "Integrated Mining and Quarrying Capabilities",
    image: img("intro.jpg"),
    heading: "Built Around Your Project",
    paras: [
      "Al Tasnim brings together the expertise, equipment and operational experience to move mining and quarrying projects forward. From drilling and blasting to extraction and materials processing, our capabilities are backed by experience delivering mining contracts for clients and directly operating quarries and processing plants in Oman.",
      "Whether you need a single service or an integrated delivery package, we provide a flexible approach tailored to your operational priorities. Dedicated teams, fleets matched to each project's demands, and drilling and blasting delivered in partnership with ASAS support efficient execution, coordinated operations and sustained productivity.",
    ],
  },
  vision: {
    title: "Vision",
    text: "To be a globally recognized and trusted partner in nation-building, delivering excellence at scale, pioneering sustainable innovation, and creating shared prosperity for our people, partners and communities.",
  },
  mission: {
    title: "Mission",
    text: "To deliver world-class execution and value across every sector we serve, transforming bold ideas into lasting infrastructure and industrial solutions. We achieve this by fostering an inclusive, high-performance culture that empowers our people, prioritizes safety and integrity, and drives the long-term economic progress of nations and communities.",
  },
  photos: { aerial: img("aerial.jpg"), night: img("night.jpg"), site: img("site.jpg") },
  coreTitle: ["Our Core", "Values"],
  /* cy = vertical centre of the bubble on the design grid (1777 x 652) */
  core: [
    { side: "l", cy: 118, icon: "cv-1.png", title: "World-Class Execution\n& Excellence", text: "We deliver every project to the highest standard, on time and built to last" },
    { side: "l", cy: 321, icon: "cv-2.png", title: "Inclusion & People\nEmpowerment", text: "We back our people with the opportunities and support to grow and lead" },
    { side: "l", cy: 523, icon: "cv-3.png", title: "Progressive\nInnovation", text: "We adopt smarter methods and technologies to improve how projects are delivered" },
    { side: "r", cy: 118, icon: "cv-4.png", title: "Leadership Built\non Trust", text: "We earn confidence through transparency, reliability and promises kept" },
    { side: "r", cy: 321, icon: "cv-5.png", title: "Uncompromising\nSafety & Care", text: "Safety comes first on every site, for our teams, partners and communities" },
    { side: "r", cy: 523, icon: "cv-6.png", title: "Shared Prosperity &\nStewardship", text: "We create lasting value for communities and care for the environments we work in" },
  ],
  why: {
    eyebrow: "Why Al Tasnim",
    sub: "The Al Tasnim Advantage",
    cards: [
      {
        n: "01", icon: "why-1.png", tone: "or", title: "One delivery partner",
        text: "Combine Al Tasnim's four service lines under one contract tailored to your project. Instead of coordinating multiple contractors with separate scopes, schedules and interfaces, you work with a single accountable team. This means simpler management, clearer responsibility and faster decisions from planning through to handover",
        to: 4, unit: " services", label: "under one contract",
      },
      {
        n: "02", icon: "why-2.png", tone: "sl", title: "Development to Production",
        text: "The Al Wash-hi Copper & Gold project combines plant and infrastructure delivery with mine operations from development onward. Al Tasnim stays involved beyond construction, supporting the transition from build phase to steady production so your operation ramps up smoothly and with continuity of knowledge",
        to: 1, unit: " Mtpa", label: "processing plant built at Al Hadeetha",
      },
      {
        n: "03", icon: "why-3.png", tone: "or", title: "Integrated Explosives Supply",
        text: "Partner ASAS supports blasting with explosives manufacture, storage and transport in Oman. Local supply helps secure dependable availability, reduces logistics risk and keeps drilling and blasting programmes aligned with your mine plan",
        to: 12500, unit: " t", label: "ASAS annual ANFO production",
      },
      {
        n: "04", icon: "why-4.png", tone: "sl", title: "Al Tasnim Group Strength",
        text: "Backed by 25,000+ Group employees and ISO-certified quality, environment and safety systems. This scale provides depth of manpower, equipment and technical expertise, while certified systems ensure that every project is delivered to consistent, auditable standards of quality and safety",
        to: 6000, plus: true, unit: "", label: "Group vehicles and equipment",
      },
    ],
  },
};
