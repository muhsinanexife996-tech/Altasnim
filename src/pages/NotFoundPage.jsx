import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/notfound.css";
import { SHOW_SERVICES } from "../data/content";

const IMG = `${import.meta.env.BASE_URL}images/pit.jpg`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const quick = [
  SHOW_SERVICES && { label: "Services", to: "/services" },
  { label: "News", to: "/news" },
  { label: "Contact us", to: "/contact" },
].filter(Boolean);

export default function NotFoundPage() {
  useEffect(() => { window.scrollTo(0, 0); document.title = "Page not found | Al Tasnim Gulf Ltd"; }, []);
  return (
    <main className="nf">
      <div className="nf-in">
        <div className="nf-tx">
          <span className="nf-eb">Error 404</span>
          <div className="nf-num" aria-hidden="true">
            <span>4</span><span className="nf-o"><i /></span><span>4</span>
          </div>
          <h1>This page is off the map</h1>
          <p>The page you are looking for may have been moved, renamed or no longer exists. Let us take you back to a known site.</p>
          <div className="nf-act">
            <Link to="/" className="nf-btn nf-pri"><span>Back to home</span><Arrow /></Link>
            <Link to="/contact" className="nf-btn nf-sec"><span>Contact us</span></Link>
          </div>
          <div className="nf-q">
            <small>Or visit</small>
            {quick.map((q) => <Link key={q.label} to={q.to}>{q.label}</Link>)}
          </div>
        </div>
        <div className="nf-ph" aria-hidden="true">
          <div className="nf-im" style={{ backgroundImage: `url(${IMG})` }} />
          <span className="nf-tag"><b>404</b> Not found</span>
        </div>
      </div>
    </main>
  );
}
