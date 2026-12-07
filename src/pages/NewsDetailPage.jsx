import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import "../styles/services.css";
import "../styles/news.css";
import ServicesHero from "../components/organisms/ServicesHero";
import NewsArticle from "../components/organisms/NewsArticle";
import { articles, newsPage } from "../data/newsPage";

export default function NewsDetailPage() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!a) return <Navigate to="/news" replace />;
  const hero = { ...newsPage.hero, crumb: { label: "News", href: "/news", current: a.crumb || a.title } };
  return (
    <main className="svp" key={slug}>
      <ServicesHero data={hero} />
      <NewsArticle a={a} />
    </main>
  );
}
