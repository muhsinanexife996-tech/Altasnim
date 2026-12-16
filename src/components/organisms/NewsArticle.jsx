import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useInViewOnce from "../../hooks/useInViewOnce";
import { articles } from "../../data/newsPage";
import NewsCard, { Arrow } from "./NewsCard";

export default function NewsArticle({ a }) {
  const artRef = useRef(null);
  const relRef = useRef(null);
  const [on, setOn] = useState(false);
  const rSeen = useInViewOnce(relRef, 0.12);
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  useEffect(() => {
    setOn(false);
    const t = setTimeout(() => setOn(true), 120);
    return () => clearTimeout(t);
  }, [a.slug]);

  const url = typeof window !== "undefined" ? window.location.href : "";
  const share = [
    { k: "f", label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { k: "X", label: "Share on X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}` },
    { k: "in", label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
  ];

  return (
    <>
      <section ref={artRef} className={"nd" + (on ? " in" : "")}>
        <aside className="nd-side">
          <div className="nd-date">
            <span className="nd-day"><b>{a.day}</b></span>
            <small>{a.month}</small>
          </div>
          <i className="nd-ln" />
          <div className="nd-sh">
            {share.map((s, i) => (
              <a key={s.k} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} style={{ "--i": i }}>{s.k}</a>
            ))}
          </div>
        </aside>

        <article className="nd-main">
          <span className="nd-tag">{a.tag}</span>
          <h1>{a.heading || a.title}</h1>
          <figure className="nd-im"><i style={{ backgroundImage: `url(${a.cover || a.image})` }} /></figure>
          <div className="nd-tx">
            <p><strong>{a.lead}</strong>{a.body[0]}</p>
            {a.body.slice(1).map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </article>
      </section>

      <section className="np nd-rel">
        <div className="nd-rh">
          <div className="np-hd">
            <div className={"np-eb" + (rSeen ? " in" : "")}>Keep reading</div>
            <h2 className={rSeen ? "in" : ""}>Related stories</h2>
          </div>
          <Link to="/news" className={"nd-all" + (rSeen ? " in" : "")}>All news <Arrow /></Link>
        </div>
        <div ref={relRef} className={"np-gr" + (rSeen ? " in" : "")}>
          {related.map((n, i) => <NewsCard key={n.slug} n={n} i={i} />)}
        </div>
      </section>
    </>
  );
}
