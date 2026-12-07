import { useEffect } from "react";
import "../styles/services.css";
import "../styles/news.css";
import ServicesHero from "../components/organisms/ServicesHero";
import NewsList from "../components/organisms/NewsList";
import { newsPage } from "../data/newsPage";

/* banner is the same component as the Services banner */
export default function NewsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="svp">
      <ServicesHero data={newsPage.hero} />
      <NewsList />
    </main>
  );
}
