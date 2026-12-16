import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "../styles/services.css";
import "../styles/news.css";
import "../styles/projects.css";
import ServicesHero from "../components/organisms/ServicesHero";
import { projectsPage as d } from "../data/projectsPage";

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

function Rv({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, on] = useInView();
  return <Tag ref={ref} style={{ "--d": delay }} className={`pj-rv${on ? " in" : ""} ${className}`} {...rest}>{children}</Tag>;
}

function Count({ to, on }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    let raf; const t0 = performance.now();
    const f = (t) => {
      const p = Math.min((t - t0) / 1500, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{v}</>;
}

/* set to true to show the Case Studies and Track Record sections again */
const SHOW_CASE_AND_TRACK = true;

const Eb = ({ children }) => <div className="pj-eb">{children}</div>;

export default function ProjectsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [open, setOpen] = useState(0);
  const [more, setMore] = useState(false);
  const [tab, setTab] = useState(0);
  const tabsRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const [plantRef, plantOn] = useInView(0.2);
  const [glanceRef, glanceOn] = useInView(0.5);

  useLayoutEffect(() => {
    const place = () => {
      const b = tabsRef.current?.querySelectorAll("button")[tab];
      if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);

  const t = d.track.tabs[tab];

  return (
    <main className="svp pj">
      <ServicesHero data={d.hero} />

      {/* 1 · intro + scope */}
      <section className="pj-sec pj-s1">
        <div className="pj-gr">
          <Rv>
            <Eb>{d.intro.eyebrow}</Eb>
            <h2 className="pj-h2">{d.intro.title}</h2>
            {d.intro.paras.map((p, i) => <p key={i} className="pj-p">{p}</p>)}
          </Rv>
          <Rv className="pj-pic" delay={0.15}>
            <div style={{ backgroundImage: `url(${d.intro.image})` }} />
            <span className="pj-chip"><b>{d.intro.chip.big}</b><span>{d.intro.chip.small[0]}<br />{d.intro.chip.small[1]}</span></span>
          </Rv>
        </div>

        <Rv className="pj-sc">
          <h3>{d.scope.title}</h3>
          <div className="pj-ac">
            {d.scope.items.map((it, i) => {
              const on = open === i;
              return (
                <div key={it.t} className={"pj-it" + (on ? " on" : "")}>
                  <button className="pj-hdr" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                    <span className="pj-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pj-t">{it.t}</span>
                    <span className="pj-pm" aria-hidden="true" />
                  </button>
                  <div className="pj-bd"><div><p>{it.p}</p></div></div>
                </div>
              );
            })}
          </div>
        </Rv>
      </section>

      {SHOW_CASE_AND_TRACK && (
      <>
      {/* 2 · plant */}
      <section ref={plantRef} className={"pj-plant" + (plantOn ? " in" : "")}>
        <div className="pj-plant-bg" style={{ backgroundImage: `url(${d.plant.image})` }} />
        <div className="pj-plant-in">
          <Rv><Eb>Our work</Eb><h2 className="pj-h2">{d.plant.title}</h2><h3 className="pj-sub">{d.plant.sub}</h3></Rv>
          <Rv className="pj-gr2">
            <div className="pj-dl">
              {d.plant.details.map((x) => <div key={x.k}><small>{x.k}</small><b>{x.v}</b></div>)}
            </div>
            <p>{d.plant.para}</p>
          </Rv>
          <Rv className="pj-gl">
            <h3>{d.plant.glanceTitle}</h3>
            <div className="pj-row" ref={glanceRef}>
              {d.plant.glance.map((g) => (
                <div className="pj-st" key={g.l}>
                  <b>{g.text ? <span className="pj-tx">{g.text}</span> : <><Count to={g.n} on={glanceOn} />{g.suffix && <em>{g.suffix}</em>}</>}</b>
                  <span>{g.l}</span>
                </div>
              ))}
            </div>
            <div className="pj-ref">{d.plant.ref}</div>
          </Rv>
        </div>
      </section>

      {/* 3 · track record */}
      <section className="pj-s3 pj-vb">
        <Rv className="pj-vh">
          <Eb>Our record</Eb>
          <h2 className="pj-h2">{d.track.title}</h2>
          <h3 className="pj-sub">{d.track.sub}</h3>
          <p className="pj-lead">{d.track.lead}</p>
        </Rv>

        <div className="pj-more">
          <button className={"pj-mb" + (more ? " on" : "")} aria-expanded={more} onClick={() => setMore(!more)}>
            <span className="pj-pm" aria-hidden="true" /><span>{more ? "Show less" : "Read more"}</span>
          </button>
          <div className={"pj-mbd" + (more ? " on" : "")}>
            <div>
              <div className="pj-two">
                {d.track.more.map((b, i) => (
                  <div className="pj-b2" key={b.t}>
                    <span className="pj-no">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{b.t}</h3><p>{b.p}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Rv className="pj-ctabsec">
          <div className="pj-tabs" ref={tabsRef} role="tablist">
            <span className="pj-pill" style={{ left: pill.left, width: pill.width }} />
            {d.track.tabs.map((x, i) => (
              <button key={x.name} role="tab" aria-selected={tab === i} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{x.name}</button>
            ))}
          </div>
          <div className="pj-panel">
            <div className="pj-pimg">
              <div key={tab} style={{ backgroundImage: `url(${t.image})` }} />
              <span className="pj-chip"><b>{t.chip.big}</b><span>{t.chip.small[0]}<br />{t.chip.small[1]}</span></span>
            </div>
            <div className="pj-pbody">
              <div className="pj-tp" key={tab}>
                <div className="pj-meta">{t.meta.map(([k, v]) => <span key={k}><b>{k}:</b> {v}</span>)}</div>
                <p>{t.p1}</p>
                <div className="pj-kp">{t.kp.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
                {t.p2 && <p><strong>{t.lead}</strong> {t.p2}</p>}
              </div>
            </div>
          </div>
        </Rv>
      </section>
      </>
      )}
    </main>
  );
}
