const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

const LEAD = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const BODY = [
  " Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
];
const EXC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut...";

/* All stories. The first one is the featured story on /news.
   slug = address (/news/<slug>); day + month show beside the article.
   image = photo on the list / cards, cover = big photo on the story page (optional), pos = focus point of image.
   Replace the lorem text and images with real stories. */
export const articles = [
  {
    slug: "lorem-ipsum-dolor-sit-amet",
    tag: "Operations", date: "Nov 07, 2025", day: "07", month: "Nov 2025",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing",
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod",
    crumb: "Lorem ipsum",
    excerpt: EXC, image: img("news-featured.jpg"), pos: "25% center", lead: LEAD, body: BODY,
  },
  {
    slug: "sed-do-eiusmod-tempor-incididunt",
    tag: "Exploration", date: "Dec 13, 2025", day: "13", month: "Dec 2025",
    title: "Sed do eiusmod tempor incididunt ut labore",
    crumb: "Sed do eiusmod",
    excerpt: EXC, image: img("pit.jpg"), lead: LEAD, body: BODY,
  },
  {
    slug: "ut-enim-ad-minim-veniam",
    tag: "Safety", date: "Mar 22, 2026", day: "22", month: "Mar 2026",
    title: "Ut enim ad minim veniam, quis nostrud exercitation",
    crumb: "Ut enim ad minim",
    excerpt: EXC, image: img("intro-2.jpg"), lead: LEAD, body: BODY,
  },
  {
    slug: "duis-aute-irure-dolor",
    tag: "Corporate", date: "Apr 10, 2026", day: "10", month: "Apr 2026",
    title: "Duis aute irure dolor in reprehenderit in voluptate",
    crumb: "Duis aute irure",
    excerpt: EXC, image: img("services-t.jpg"), lead: LEAD, body: BODY,
  },
];

export const newsPage = {
  hero: {
    image: img("hero.jpg"),
    title: "News",
    subtitle: "Latest news from Al Tasnim Gulf",
  },
  featured: articles[0],
  eyebrow: "Latest stories",
  title: "More from our newsroom",
  items: articles.slice(1),
};
