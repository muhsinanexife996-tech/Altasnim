/* Detail pages for services 1, 3 and 4 (service 2 is the main /services page).
   All text comes from the supplied website-content document. */
const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

/* places n stops evenly along the wave: x / y in %, alternating below / above */
const layout = (items) => items.map((it, i) => ({
  n: i + 1,
  x: +(9.5 + (81 / (items.length - 1)) * i).toFixed(1),
  y: i % 2 ? 36.2 : 60.3,
  pos: i % 2 ? "up" : "dn",
  ...it,
}));

const miningProjectDevelopment = {
  slug: "mining-project-development",
  hero: { image: img("shutterstock_2589693685.jpg"), title: "Services", subtitle: "Mining project development" },
  overview: {
    eyebrow: "What we do",
    titleLines: ["From Mineral Assets", "to Commercial Production"],
    image: img("pit.jpg"),
    tag: "Project development",
    lead: "Al Tasnim Gulf supports the transformation of mineral assets into commercially viable mining and mineral processing operations. Drawing on the Group’s multidisciplinary engineering, construction and industrial project execution capabilities, we provide coordinated development solutions that connect technical studies with practical project implementation.",
    paragraphs: [],
  },
  intro: { eyebrow: "Our approach", title: "Our project development approach", sub: "Our approach integrates engineering, procurement, construction and operational readiness, supporting mine owners and investors in reducing development risks, optimizing capital expenditure and establishing efficient, sustainable operations." },
  steps: layout([
  {
    "t": "Project Development Planning",
    "d": "Turning studies into a practical execution plan.",
    "p": [
      "We support the translation of technical and feasibility studies into practical project execution strategies. Our approach considers mine development requirements, processing technologies, infrastructure, capital and operating costs, construction schedules and operational readiness to establish a coordinated development program."
    ]
  },
  {
    "t": "Engineering and Design",
    "d": "Sound, efficient engineering for mines and plants.",
    "p": [
      "Through our multidisciplinary capabilities and specialist engineering partners, we support engineering and design activities for mining operations, mineral processing facilities and associated infrastructure. Our focus is on developing technically sound, commercially efficient and operationally practical solutions aligned with each project’s requirements."
    ]
  },
  {
    "t": "Engineering, Procurement and Construction",
    "d": "Integrated EPC delivery for mining projects.",
    "p": [
      "Drawing on the established execution capabilities of Al Tasnim Group, we support integrated engineering, procurement and construction (EPC) delivery for mining and mineral processing projects.",
      "Our approach combines engineering coordination, equipment procurement, civil and structural works, mechanical installation, electrical systems and instrumentation, providing a coordinated framework for efficient project execution."
    ]
  },
  {
    "t": "Mineral Processing Plant Development",
    "d": "Plants designed around ore and product needs.",
    "p": [
      "We support the development of mineral processing and beneficiation facilities designed around ore characteristics, metallurgical requirements, production capacity and final product specifications.",
      "Our capabilities encompass the coordination and execution of facilities for crushing, grinding, screening, material handling, mineral separation and associated processing infrastructure, working with specialist technology and engineering partners where required."
    ]
  },
  {
    "t": "Mine Infrastructure and Utilities",
    "d": "Roads, buildings, power and water for operations.",
    "p": [
      "We support the development of essential mining infrastructure, including access roads, haul roads, workshops, warehouses, administrative buildings, accommodation facilities, power distribution, water supply and other utilities.",
      "By integrating infrastructure development with mine planning and processing requirements, we help establish the foundations for safe, efficient and reliable operations."
    ]
  },
  {
    "t": "Project Management and Execution",
    "d": "Disciplined control of cost, schedule and quality.",
    "p": [
      "We provide coordinated project management support throughout the development process, focusing on engineering interfaces, procurement, construction planning, contractor coordination, quality assurance, cost control and schedule management.",
      "Our approach promotes accountability, transparent communication and disciplined execution throughout the project life cycle."
    ]
  },
  {
    "t": "Commissioning and Operational Readiness",
    "d": "A smooth step from construction to production.",
    "p": [
      "We support the transition from construction to production through commissioning coordination, operational readiness planning, equipment preparation, workforce mobilization and production ramp-up.",
      "By incorporating operational considerations throughout project development, we aim to minimize transition risks and support the establishment of stable commercial production."
    ]
  }
]),
  stats: [
  {
    "title": "Al Wash-hi",
    "label": "Copper & Gold Project, Oman – mineral processing plant and associated infrastructure development"
  },
  {
    "value": 1,
    "decimals": 0,
    "unit": "Mtpa",
    "label": "Mineral processing plant capacity at Al Hadeetha"
  },
  {
    "title": "Group-wide",
    "label": "Multidisciplinary engineering, procurement, construction and industrial project execution capabilities across Al Tasnim Group"
  }
],
};

const drillingAndBlasting = {
  slug: "integrated-drilling-and-blasting-expertise",
  hero: { image: img("hero-2.jpg"), title: "Services", subtitle: "Integrated drilling and blasting" },
  overview: {
    eyebrow: "What we do",
    titleLines: ["Optimizing Fragmentation.", "Enhancing Mining Productivity."],
    image: img("services-t.jpg"),
    tag: "In Partnership with ASAS",
    lead: "Drilling and blasting are fundamental to the efficiency, safety and overall cost of mining and quarrying operations. Through our partnership with ASAS, Al Tasnim Gulf brings together production drilling, blast engineering, controlled blasting and explosives-related expertise under a coordinated operational approach.",
    paragraphs: [],
  },
  intro: { eyebrow: "Our capabilities", title: "Our drilling and blasting capabilities", sub: "Our objective is to achieve consistent rock fragmentation, improve excavation efficiency and optimize downstream loading, hauling and processing performance while maintaining rigorous safety and environmental standards." },
  steps: layout([
  {
    "t": "Production Drilling",
    "d": "Drilling for pits, quarries and infrastructure.",
    "p": [
      "We provide production drilling solutions for open-pit mines, quarries, road cuts, trenches and infrastructure development projects.",
      "Drilling equipment and operational approaches are selected according to geological conditions, rock characteristics, production requirements and project specifications, supporting efficient and consistent drilling performance."
    ]
  },
  {
    "t": "Blast Engineering and Design",
    "d": "Controlled, consistent rock fragmentation.",
    "p": [
      "Our blast engineering approach focuses on achieving controlled and consistent rock fragmentation tailored to the requirements of each mining or quarrying operation.",
      "Through engineering assessment, geological understanding and operational performance evaluation, we seek to improve fragmentation, reduce oversized material, enhance excavation productivity and optimize overall mining and processing costs."
    ]
  },
  {
    "t": "Controlled and Specialized Blasting",
    "d": "Vibration management near sensitive areas.",
    "p": [
      "We support controlled blasting solutions for operations near sensitive infrastructure, buildings, utilities and environmentally sensitive areas.",
      "Our approach emphasizes vibration management, environmental monitoring and the protection of surrounding infrastructure while achieving the required excavation and production objectives."
    ]
  },
  {
    "t": "Fragmentation and Operational Optimization",
    "d": "Better fragmentation, lower downstream cost.",
    "p": [
      "We evaluate blasting performance in relation to subsequent mining and processing activities, recognizing that effective fragmentation can improve excavation efficiency, equipment productivity, crushing performance and overall operating costs.",
      "By coordinating drilling and blasting with mine planning and production requirements, we support continuous operational improvement across the mining value chain."
    ]
  },
  {
    "t": "Integrated Explosives Supply",
    "d": "Explosives manufacturing and supply expertise.",
    "p": [
      "Through ASAS, we draw on established experience in industrial explosives manufacturing and supply. ASAS operates an ANFO manufacturing facility in Sohar, Oman, providing an established foundation in explosives production and supply chain management.",
      "The Group’s experience supports opportunities to develop integrated explosives supply solutions in Saudi Arabia, including potential future manufacturing and distribution capabilities, subject to commercial feasibility, applicable licensing and regulatory approvals."
    ]
  },
  {
    "t": "Explosives Transportation and Storage",
    "d": "Licensed transport, storage and compliance.",
    "p": [
      "Our partnership draws on ASAS’s established expertise in licensed explosives transportation, storage facilities and regulatory compliance in Oman.",
      "Explosives transportation, storage and supply arrangements in Saudi Arabia are subject to applicable local authorizations, regulatory requirements and project-specific agreements."
    ]
  }
]),
  stats: [
  {
    "value": 10,
    "decimals": 0,
    "unit": "million m³",
    "label": "Rock blasted by ASAS in Oman"
  },
  {
    "value": 12500,
    "decimals": 0,
    "unit": "t/yr",
    "label": "ASAS ANFO production capacity"
  },
  {
    "value": 10,
    "decimals": 0,
    "unit": "rigs",
    "label": "Hydraulic drilling rigs in the established ASAS fleet"
  }
],
};

const quarryingAndProcessing = {
  slug: "quarrying-crushing-and-materials-processing",
  hero: { image: img("intro-2.jpg"), title: "Services", subtitle: "Quarrying, crushing and materials processing" },
  overview: {
    eyebrow: "What we do",
    titleLines: ["From Mineral Extraction", "to High-Quality Products"],
    image: img("intro-1.jpg"),
    tag: "Quarrying and processing",
    lead: "Al Tasnim Gulf provides integrated quarrying and materials processing solutions supporting Saudi Arabia’s construction, mining, manufacturing and industrial sectors.",
    paragraphs: ["Drawing on the Group’s established experience in developing and operating quarries and processing facilities in Oman, we bring together quarry development, mineral extraction, crushing, screening, washing and materials supply capabilities to support efficient production and consistent product quality."],
  },
  intro: { eyebrow: "Our capabilities", title: "Our quarrying and processing capabilities", sub: "Our services extend beyond construction aggregates to quarrying and processing solutions for industrial minerals, aligned with the specific characteristics of each resource and the requirements of its intended market." },
  steps: layout([
  {
    "t": "Quarry Development and Operations",
    "d": "From development to ongoing quarry management.",
    "p": [
      "We support quarry projects from initial development and infrastructure establishment through commercial production and ongoing operational management.",
      "Our capabilities encompass quarry planning, overburden removal, drilling and blasting, mineral extraction, loading, hauling and production scheduling. Operations are tailored to geological conditions, material quality requirements, production targets and commercial objectives."
    ]
  },
  {
    "t": "Industrial Mineral Extraction",
    "d": "Selective extraction aligned to market specs.",
    "p": [
      "We provide quarrying and extraction solutions for industrial mineral operations, with particular attention to mineral quality, selective extraction and product consistency.",
      "Our approach supports the development of limestone, dolomite, silica and other industrial mineral resources, where extraction and material management must be closely aligned with downstream processing requirements and market specifications."
    ]
  },
  {
    "t": "Crushing, Screening and Washing",
    "d": "Graded products with reliable plant performance.",
    "p": [
      "We provide materials processing solutions designed to transform extracted rock into graded mineral products and aggregates that meet defined technical and commercial requirements.",
      "Drawing on the Group’s experience operating Sandvik and Metso processing equipment in Oman, we evaluate appropriate crushing, screening and washing configurations to support efficient throughput, consistent product sizing and reliable plant performance."
    ]
  },
  {
    "t": "Sand and Aggregate Production",
    "d": "Aggregates and manufactured sand to specification.",
    "p": [
      "Our capabilities support the production of graded aggregates, manufactured sand and other construction materials for concrete, asphalt, road construction, infrastructure and industrial applications.",
      "Production processes are aligned with material characteristics and customer specifications, supporting consistent quality, operational efficiency and dependable supply."
    ]
  },
  {
    "t": "Industrial Mineral Processing and Value Addition",
    "d": "Higher-value materials for industry.",
    "p": [
      "We support the development and operation of industrial mineral processing solutions, including crushing, grinding, classification and product grading, subject to the specific requirements of each project.",
      "Our approach focuses on increasing the commercial value of mineral resources by producing materials that meet the technical specifications of downstream manufacturing and industrial consumers."
    ]
  },
  {
    "t": "Quality Assurance and Product Consistency",
    "d": "Sampling, testing and process controls.",
    "p": [
      "Quality management is integrated throughout extraction, processing and product delivery.",
      "Through appropriate sampling, testing, process monitoring and production controls, we support compliance with agreed product specifications, enabling clients to maintain consistency in their downstream operations and meet market requirements."
    ]
  },
  {
    "t": "Integrated Materials Supply",
    "d": "Reliable supply from quarry to customer.",
    "p": [
      "We support coordinated materials supply arrangements connecting quarry operations, processing facilities, stockpile management and delivery to industrial facilities, construction projects, ready-mix plants and manufacturing operations.",
      "By integrating extraction, processing and logistics, we seek to improve supply reliability, reduce operational interfaces and establish efficient, long-term materials supply solutions."
    ]
  }
]),
  stats: [
  {
    "value": 2.9,
    "decimals": 1,
    "unit": "Mtpa",
    "label": "Crushing capacity at Liwa and Rustaq, Oman"
  },
  {
    "value": 4.0,
    "decimals": 1,
    "unit": "Mtpa",
    "label": "Planned capacity across two Samail quarries"
  },
  {
    "value": 4,
    "decimals": 0,
    "unit": "licenses",
    "label": "Quarry licenses held in Oman, as reported in the Group’s reference information"
  }
],
};

export const serviceDetails = {
  [miningProjectDevelopment.slug]: miningProjectDevelopment,
  [drillingAndBlasting.slug]: drillingAndBlasting,
  [quarryingAndProcessing.slug]: quarryingAndProcessing,
};
