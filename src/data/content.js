// true = the full Services page is live (menu "Services" opens /services). false = hidden; menu scrolls to the home Services section.
export const SHOW_SERVICES = true;

// true = the Projects page is live (menu "Projects" opens /projects). false = page hidden; the menu name stays and scrolls to the home projects section (#footprint).
export const SHOW_PROJECTS = true;

// false = the /portfolio page is hidden (its menu and footer links stay, and show the 404 page). true = page live.
export const SHOW_PORTFOLIO = false;

export const navLinks = [
  { label: "Home", href: "#home", sub: "Welcome" },
  { label: "About Us", href: "/about", sub: "Who we are" },
  { label: "Services", href: SHOW_SERVICES ? "/services" : "#services", sub: "What we offer" },
  { label: "Capabilities", href: "#capabilities", sub: "What we can do" },
  { label: "Projects", href: SHOW_PROJECTS ? "/projects" : "#footprint", sub: "Our work" },
  { label: "Our Portfolio", href: "/portfolio", sub: "Our track record" },
  { label: "News", href: "/news", sub: "Latest updates" },
];
export const contactLink = { label: "Contact Us", href: "/contact" };

export const heroSlides = [
  {
    ph: "ph-pit",
    lines: ["Mineral Exploration &", "Mining Operations", "in Saudi Arabia"],
    sub: "Exploration and contract open-pit mining across the Kingdom",
  },
  {
    ph: "ph-haul",
    lines: ["Operational Experience", "Backed by Oman's", "Al Tasnim Group"],
    sub: "Proven mining, quarrying and processing expertise from Oman",
  },
  {
    ph: "ph-hill",
    lines: ["Exploring Potential.", "Delivering Operations.", "Creating Value."],
    sub: "From mineral discovery to safe, efficient production",
  },
];

export const introPics = ["ph-worker", "ph-tyre", "ph-hillgrey"];

export const footprint = [
  { end: 9, lines: ["Exploration blocks", "in the portfolio"] },
  { end: 770, suffix: "km²", lines: ["Nominal", "block area"] },
  { end: 4, lines: ["Round 9", "licences held"] },
  { end: 5, lines: ["Round 10", "blocks awarded"] },
];

export const services = [
  {
    num: "01",
    title: "Mineral Exploration",
    text: "Nine blocks across Qassim, Madinah and Riyadh, four of them Round 9 licences carrying inherited exploration datasets. Work is geological mapping, surface sampling, database and remote-sensing interpretation, and independent technical evaluation of the historical record.",
  },
  {
    num: "02",
    title: "Contract Mining",
    text: "Production drilling and blasting, excavation and loading, haulage and material handling, haul roads and pit support, and the maintenance, fuel and reporting systems behind them — delivered to the licence holder’s mine plan.",
  },
];

export const saudiFocus = {
  titleLines: ["Saudi Focus", "Al Tasnim Group", "Strength"],
  text: "Al Tasnim Gulf is the group’s Saudi mining company. What the group supplies is practical: machines, workshops, supply lines and people.",
  end: 50,
  captionLines: ["Years since", "Al Tasnim Group", "was founded", "in Oman"],
};

export const groupStats = [
  { end: 25000, lines: ["People across", "the group"] },
  { end: 6000, lines: ["Owned vehicles,", "plant and", "equipment"] },
  { end: 500, lines: ["Civil construction", "projects", "delivered"] },
];

export const groupNote =
  "Group figures as reported in the Al Tasnim corporate presentation and mining division profile, August 2026. Group headcount is stated as 25,000+ in those documents and as 30,000+ in the brand guidelines; the lower figure is used here.";

export const news = [
  {
    date: "November 7, 2025",
    img: `${import.meta.env.BASE_URL}images/pit.jpg`,
    title: ["Lorem ipsum dolor", "sit amet, consectetuer"],
    desc: [
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit,",
      "sed diam nonummy nibh euismod tincidunt",
    ],
    href: "#",
  },
  {
    date: "December 13, 2025",
    img: `${import.meta.env.BASE_URL}images/intro-2.jpg`,
    title: ["Lorem ipsum dolor", "sit amet, consectetuer"],
    desc: [
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit,",
      "sed diam nonummy nibh euismod tincidunt",
    ],
    href: "#",
  },
  {
    date: "March 22, 2026",
    img: `${import.meta.env.BASE_URL}images/services-t.jpg`,
    title: ["Lorem ipsum dolor", "sit amet, consectetuer"],
    desc: [
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit,",
      "sed diam nonummy nibh euismod tincidunt",
    ],
    href: "#",
  },
];

export const footer = {
  about:
    "Mineral exploration and contract open-pit mining in the Kingdom of Saudi Arabia, supported by the operational experience and equipment resources of Al Tasnim Group.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Capabilities", href: "/capabilities" },
        { label: "Projects", href: SHOW_PROJECTS ? "/projects" : "#footprint" },
        { label: "Our portfolio", href: "/portfolio" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Mining Project Development", href: "/services/mining-project-development" },
        { label: "Contract Mining Across the Mine Life", href: "/services/contract-mining-across-the-mine-life" },
        { label: "Integrated Drilling and Blasting Expertise", href: "/services/integrated-drilling-and-blasting-expertise" },
        { label: "Quarrying, Crushing and Materials Processing", href: "/services/quarrying-crushing-and-materials-processing" },
      ],
    },
    {
      title: "More",
      links: [
        { label: "News", href: "/news" },
        { label: "Al Tasnim Group", href: "https://www.altasnimgroup.com/" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  social: [
    { name: "Facebook", href: "#", icon: "facebook" },
    { name: "Instagram", href: "#", icon: "instagram" },
    { name: "X", href: "#", icon: "x" },
    { name: "YouTube", href: "#", icon: "youtube" },
  ],
  copy: "© 2026 Al Tasnim Gulf Ltd. All rights reserved.",
};

// export const contactLink = { label: "Contact Us", href: "/contact" };

export const contactPage = {
  banner: { lines: ["Tell us about", "your operation."] },
  intro: "Get in touch with us",

  company: {
    name: "Al Tasnim Gulf Ltd.",
    photo: "images/contact-office.jpg",
    items: [
      { icon: "pin", lines: ["Sheikh Hassan bin Hussein bin Ali,", "Al Yarmouk, Riyadh,"] },
      { icon: "mail", lines: ["mining@altasnimgulf.com.sa"], href: "mailto:mining@altasnimgulf.com.sa" },
      { icon: "web", lines: ["www.altasnimgulf.com.sa"], href: "https://www.altasnimgulf.com.sa" },
      { icon: "tel", lines: [{ t: "+966 0000 0000", href: "tel:+9660000000000", b: true }] },
    ],
  },

  hq: {
    name: "Al Tasnim Group",
    sub: "Head Office",
    items: [
      { icon: "pin", lines: ["P.O. Box 103, Muscat,", "Postal Code 113,", "Sultanate of Oman"] },
      {
        icon: "tel",
        lines: [
          { pre: "Telephone: ", t: "+968 2421 4000", href: "tel:+96824214000" },
          { t: "+968 2421 4810", href: "tel:+96824214810" },
        ],
      },
      { icon: "mail", lines: ["info@altasnim.com"], href: "mailto:info@altasnim.com" },
      { icon: "web", lines: ["www.altasnim.com"], href: "https://www.altasnim.com" },
    ],
  },

  form: {
    title: "Send an Enquiry",
    note: "*fields marked are required",
    submit: "Submit",
    sent: "Thank you ✓",
    error: "Please try again",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "company", label: "Company", type: "text", required: true },
      { name: "email", label: "E-mail", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "type", label: "Enquiry type", type: "select",
        options: ["Mining contract", "Partnership", "Supplier registration", "Careers", "Media & press"] },
      { name: "subject", label: "Subject", type: "text", required: true },
      { name: "message", label: "Your enquiry", type: "textarea", full: true },
    ],
  },

  help: {
    title: "What we can help with",
    items: [
      "Mining contract at an operating or planned mine",
      "Partnerships and opportunities on ground you hold",
      "Supplier and subcontractor registration",
      "Careers with the Saudi organisation",
      "Media, press and general enquiries",
    ],
  },
};

/* Services mega menu (header). Change href to point a card at another page/section. */
const mg = (f) => `${import.meta.env.BASE_URL}images/${f}`;
export const megaServices = [
  { title: "Mining Project Development", text: "From Mineral Assets to Commercial Production", image: mg("shutterstock_2589693685.jpg"), href: "/services/mining-project-development" },
  { title: "Contract Mining Across the Mine Life", text: "One Operational Partner. Comprehensive Mining Solutions.", image: mg("pit.jpg"), href: "/services/contract-mining-across-the-mine-life" },
  { title: "Integrated Drilling and Blasting Expertise", text: "Optimizing Fragmentation. Enhancing Mining Productivity.", image: mg("services-t.jpg"), href: "/services/integrated-drilling-and-blasting-expertise" },
  { title: "Quarrying, Crushing and Materials Processing", text: "From Mineral Extraction to High-Quality Products", image: mg("intro-1.jpg"), href: "/services/quarrying-crushing-and-materials-processing" },
];
