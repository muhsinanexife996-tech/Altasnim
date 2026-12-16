import { Link } from "react-router-dom";

export const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function NewsCard({ n, i }) {
  return (
    <Link to={`/news/${n.slug}`} className="np-cd" style={{ "--i": i }}>
      <span className="np-cd-im">
        <i style={{ backgroundImage: `url(${n.image})`, backgroundPosition: n.pos }} />
        <em>{n.tag}</em>
      </span>
      <span className="np-cd-bd">
        <small><i />{n.date}</small>
        <h3>{n.title}</h3>
        <p>{n.excerpt}</p>
        <span className="np-km">Know more <Arrow /></span>
      </span>
      <span className="np-cd-bar" />
    </Link>
  );
}
