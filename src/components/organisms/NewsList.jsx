import { useRef } from "react";
import { Link } from "react-router-dom";
import useInViewOnce from "../../hooks/useInViewOnce";
import { newsPage as d } from "../../data/newsPage";
import NewsCard, { Arrow } from "./NewsCard";

export default function NewsList() {
  const fRef = useRef(null);
  const gRef = useRef(null);
  const fSeen = useInViewOnce(fRef, 0.15);
  const gSeen = useInViewOnce(gRef, 0.12);
  const f = d.featured;

  return (
    <section className="np">
      {/* featured story (the observer watches the wrapper, not the clipped card) */}
      <div ref={fRef}>
        <Link to={`/news/${f.slug}`} className={"np-ft" + (fSeen ? " in" : "")}>
          <i className="np-ft-im" style={{ backgroundImage: `url(${f.image})`, backgroundPosition: f.pos }} />
          <span className="np-ft-sh" />
          <span className="np-ft-tx">
            <small>{f.date}</small>
            <b>{f.title}</b>
          </span>
          <span className="np-rm">Read more <Arrow /></span>
        </Link>
      </div>

      {/* more stories */}
      <div className="np-hd">
        <div className={"np-eb" + (gSeen ? " in" : "")}>{d.eyebrow}</div>
        <h2 className={gSeen ? "in" : ""}>{d.title}</h2>
      </div>

      <div ref={gRef} className={"np-gr" + (gSeen ? " in" : "")}>
        {d.items.map((n, i) => <NewsCard key={n.slug} n={n} i={i} />)}
      </div>
    </section>
  );
}
