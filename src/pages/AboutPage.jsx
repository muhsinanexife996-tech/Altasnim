import { useEffect, useRef, useState } from "react";
import "../styles/services.css";
import "../styles/news.css";
import "../styles/about.css";
import ServicesHero from "../components/organisms/ServicesHero";
import { aboutPage as d } from "../data/aboutPage";

const img = (f) => `${import.meta.env.BASE_URL}images/about/${f}`;

/* adds .in once the element scrolls into view */
function useInView(amount = 0.15) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [on, amount]);
  return [ref, on];
}

/* reveal wrapper: dir = "u" (up, default) | "l" | "r" | "z" (zoom) */
function Rv({ as: Tag = "div", dir = "u", className = "", delay = 0, children, ...rest }) {
  const [ref, on] = useInView();
  return <Tag ref={ref} style={{ "--d": delay }} className={`ab-rv ab-${dir}${on ? " in" : ""} ${className}`} {...rest}>{dir === "w" ? <span className="ab-wsp">{children}</span> : children}</Tag>;
}

function Count({ to, on, plus }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    let raf; const t0 = performance.now();
    const f = (t) => {
      const p = Math.min((t - t0) / 1600, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{v.toLocaleString("en-US")}{plus ? "+" : ""}</>;
}

/* connector geometry on the 1777 x 652 design grid: [outer dot, path, ring dot] */
const LINES = [
  { d: "M602 118 H678 L733 173", a: [587, 118], b: [740, 180], mid: false },
  { d: "M602 321 H675", a: [587, 321], b: [683, 321], mid: true },
  { d: "M602 523 H678 L733 468", a: [587, 523], b: [740, 461], mid: false },
  { d: "M1160 118 H1084 L1029 173", a: [1175, 118], b: [1021, 180], mid: false },
  { d: "M1160 321 H1087", a: [1175, 321], b: [1079, 321], mid: true },
  { d: "M1160 523 H1084 L1029 468", a: [1175, 523], b: [1021, 461], mid: false },
];

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [cvRef, cvOn] = useInView(0.25);
  const [whyRef, whyOn] = useInView(0.25);
  const [hv, setHv] = useState(-1);

  return (
    <main className="svp ab">
      <ServicesHero data={d.hero} />

      {/* 1 · intro */}
      <section className="ab-sec ab-s1">
        <Rv as="h2" dir="w" className="ab-h1">{d.intro.title}</Rv>
        <div className="ab-ig">
          <Rv dir="c" className="ab-ipic"><div style={{ backgroundImage: `url(${d.intro.image})` }} /></Rv>
          <div className="ab-itx">
            <Rv as="h3" className="ab-h3" delay={0.1}>{d.intro.heading}</Rv>
            {d.intro.paras.map((p, i) => <Rv as="p" key={i} delay={0.2 + i * 0.12}>{p}</Rv>)}
          </div>
        </div>
      </section>

      {/* 2 · vision and mission */}
      <section className="ab-sec ab-s2">
        <div className="ab-vm">
          <div className="ab-col">
            <Rv dir="l" className="ab-card ab-vc"><h3>{d.vision.title}</h3><p>{d.vision.text}</p></Rv>
            <Rv dir="c" delay={0.15} className="ab-ph ab-ph-a"><div style={{ backgroundImage: `url(${d.photos.aerial})` }} /></Rv>
          </div>
          <div className="ab-col">
            <Rv dir="c" delay={0.05} className="ab-ph ab-ph-n"><div style={{ backgroundImage: `url(${d.photos.night})` }} /></Rv>
          </div>
          <div className="ab-col">
            <Rv dir="c" delay={0.2} className="ab-ph ab-ph-s"><div style={{ backgroundImage: `url(${d.photos.site})` }} /></Rv>
            <Rv dir="r" delay={0.3} className="ab-card ab-mc"><h3>{d.mission.title}</h3><p>{d.mission.text}</p></Rv>
          </div>
        </div>
      </section>

      {/* 3 · core values diagram */}
      <section className="ab-sec ab-s3">
        <div ref={cvRef} className={"ab-cv" + (cvOn ? " in" : "")}>
          <svg className="ab-cv-svg" viewBox="0 25 1777 590" aria-hidden="true">
            <defs>
              <filter id="abGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            <circle className="ab-ring" cx="881" cy="321" r="199" />
            <circle className="ab-ring-spin" cx="881" cy="321" r="199" />
            {LINES.map((l, i) => (
              <g key={i} className={"ab-lg" + (hv === i ? " hl" : "")} style={{ "--i": i }}>
                <path className="ab-line" d={l.d} />
                <circle className="ab-ping" cx={l.a[0]} cy={l.a[1]} r="8" />
                <circle className={"ab-dot" + (l.mid ? " m" : "")} cx={l.a[0]} cy={l.a[1]} r="8" />
                <circle className="ab-ping p2" cx={l.b[0]} cy={l.b[1]} r="8" />
                <circle className={"ab-dot" + (l.mid ? " m" : "")} cx={l.b[0]} cy={l.b[1]} r="8" />
                <g className="ab-trav">
                  <circle r="12" fill="#f7841f" opacity=".4" filter="url(#abGlow)" />
                  <circle r="5" fill="#f7841f" />
                  <animateMotion dur="3.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={l.d} />
                </g>
              </g>
            ))}
          </svg>

          <div className="ab-orb"><span>{d.coreTitle[0]}<br />{d.coreTitle[1]}</span></div>

          {d.core.map((c, i) => (
            <div
              key={i}
              className={`ab-cvi ${c.side}`}
              style={{ "--cy": c.cy, "--i": i }}
              onMouseEnter={() => setHv(i)}
              onMouseLeave={() => setHv(-1)}
            >
              <div className="ab-bub"><svg className="ab-bs" viewBox="-100 -100 227 200" aria-hidden="true"><path d="M126 -2 Q128 0 126 2 Q112 12 98 22 Q94 30 91 40 A100 100 0 1 1 91 -40 Q94 -30 98 -22 Q112 -12 126 -2Z" /></svg><img src={img(c.icon)} alt="" loading="lazy" /></div>
              <div className="ab-ctx"><h4>{c.title}</h4><p>{c.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 · why al tasnim */}
      <section className="ab-sec ab-s4">
        <Rv as="h2" dir="w" className="ab-wh">{d.why.eyebrow}</Rv>
        <Rv as="p" delay={0.1} className="ab-ws">{d.why.sub}</Rv>
        <div ref={whyRef} className={"ab-wg" + (whyOn ? " in" : "")}>
          {d.why.cards.map((c, i) => (
            <article key={c.n} className={`ab-wc ${c.tone}`} style={{ "--k": i }}>
              <div className="ab-wt">
                <span className="ab-wn">{c.n}</span>
                <img className="ab-wi" src={img(c.icon)} alt="" loading="lazy" />
                <h3>{c.title}</h3>
              </div>
              <i className="ab-bar" />
              <div className="ab-wb">
                <p>{c.text}</p>
                <div className="ab-st">
                  <b><span className="ab-num"><Count to={c.to} on={whyOn} plus={c.plus} /></span>{c.unit}</b>
                  <small>{c.label}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
