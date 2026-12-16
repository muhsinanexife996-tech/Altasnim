import { useEffect, useRef, useState } from "react";
import "../styles/services.css";
import "../styles/news.css";
import "../styles/portfolio.css";
import ServicesHero from "../components/organisms/ServicesHero";
import { portfolioPage as d } from "../data/portfolioPage";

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
  return <Tag ref={ref} style={{ "--d": delay }} className={`pf-rv${on ? " in" : ""} ${className}`} {...rest}>{children}</Tag>;
}

function Count({ to, on, dec = 0, pre = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    let raf; const t0 = performance.now();
    const f = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{pre}{v.toFixed(dec)}</>;
}

/* small line icons */
const sv = (kids) => (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{kids}</svg>
);
const IcTarget = sv(<><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>);
const IcLayers = sv(<><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>);
const IcTrend = sv(<><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>);
const IcMagnet = sv(<><path d="M6 3v9a6 6 0 0 0 12 0V3" /><path d="M6 7h4M14 7h4" /></>);
const IcMount = sv(<><path d="m3 19 6-10 4 6 3-4 5 8H3Z" /></>);
const IcEye = sv(<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>);
const tIcons = [IcTarget, IcLayers, IcTrend, IcMagnet, IcMount];
const rIcons = [IcEye, IcLayers];

const Head = ({ eb, title, text }) => (
  <Rv className="pf-hd">
    <div>
      <div className="pf-eb">{eb}</div>
      <h2>{title}</h2>
    </div>
    {text && <p>{text}</p>}
  </Rv>
);

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- 1 · projects & licences ---------- */
function Licences() {
  const L = d.licences;
  const [tab, setTab] = useState(0);
  const [sr, son] = useInView(0.3);
  const max = Math.max(...L.r10.blocks.map((b) => b.km));
  const nums = ["9", "10", "11"];
  return (
    <section className="pf-sec" id="pf-s1">
      <Head eb={L.eyebrow} title={L.title} text={L.sub} />

      <div className="pf-stats" ref={sr}>
        {L.stats.map((s, i) => (
          <Rv key={s.l} delay={i * 0.08} className="pf-stat">
            <b><Count to={s.n} on={son} dec={s.d || 0} pre={s.pre || ""} />{s.u && <em>{s.u}</em>}</b>
            <span>{s.l}</span>
          </Rv>
        ))}
      </div>

      <Rv className="pf-tabs">
        <div className="pf-tabbar" role="tablist">
          {L.tabs.map((t, i) => (
            <button key={t.name} role="tab" aria-selected={tab === i} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>
              <i>{nums[i]}</i>
              <span><strong>{t.name}</strong><small>{t.meta}</small></span>
            </button>
          ))}
        </div>

        <div className="pf-tp" key={tab}>
          {tab === 0 && (
            <div className="pf-r9">
              <div className="pf-r9-l">
                <p className="pf-p">{L.r9.text}</p>
                <div className="pf-navy">
                  <b>{L.r9.card.big}</b>
                  <span>{L.r9.card.title}</span>
                  <em>{L.r9.card.tag} · {L.r9.card.date}</em>
                </div>
              </div>
              <ul className="pf-blocks">
                {L.r9.blocks.map((b, i) => (
                  <li key={b.id} style={{ "--d": i * 0.08 }}>
                    <span className="pf-bid">{b.id}</span>
                    <div><strong>{b.a}</strong><small>{b.b}</small></div>
                    <span className="pf-bar"><i style={{ "--w": b.km / 90.45, "--d": i * 0.1 }} /></span>
                    <b>{b.km.toFixed(2)} <small>km²</small></b>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === 1 && (
            <div className="pf-r9">
              <div className="pf-r9-l">
                <p className="pf-p">{L.r10.text}</p>
                <div className="pf-navy">
                  <b>{L.r10.big}</b>
                  <span>{L.r10.label}</span>
                  <em>{L.tabs[1].status}</em>
                </div>
              </div>
              <ul className="pf-blocks">
                {L.r10.blocks.map((b, i) => (
                  <li key={b.id} style={{ "--d": i * 0.08 }}>
                    <span className="pf-bid">{b.id}</span>
                    <div><strong>{b.name}</strong></div>
                    <span className="pf-bar"><i style={{ "--w": b.km / max, "--d": i * 0.1 }} /></span>
                    <b>≈{b.km} <small>km²</small></b>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === 2 && (
            <div className="pf-r11">
              {L.r11.map((c, i) => (
                <div key={c.t} className="pf-bc big" style={{ "--d": i * 0.1 }}>
                  <strong>{c.t}</strong>
                  <p>{c.p}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </Rv>

      <Rv className="pf-min">
        <div className="pf-min-h">
          <h3>{L.minerals.title}</h3>
          <p>{L.minerals.text}</p>
        </div>
        <div className="pf-min-g">
          {L.minerals.items.map((m, i) => (
            <div key={m.s} className={"pf-el" + (m.pr ? " pr" : "")} style={{ "--d": i * 0.07 }}>
              <small>{m.z}</small>
              {m.pr && <em>Priority</em>}
              <b>{m.s}</b>
              <strong>{m.n}</strong>
              {m.pr && <u>{m.pr}</u>}
            </div>
          ))}
        </div>
        <div className="pf-leg"><span><i className="o" />{L.minerals.legend[0]}</span><span><i />{L.minerals.legend[1]}</span></div>
      </Rv>
    </section>
  );
}

/* ---------- 2 · project profiles ---------- */
function Profiles() {
  const P = d.profiles, a = P.atg1, b = P.atg2;
  const [t, setT] = useState(0);
  const tg = b.targets[t];
  const TI = tIcons[t];
  return (
    <>
    <section className="pf-sec alt top" id="pf-s2">
      <Head eb={P.eyebrow} title={P.title} />
      <div className="pf-bento">
        <Rv className="pf-card pf-a1">
          <div className="pf-a1-img" style={{ backgroundImage: `url(${a.image})` }}>
            <span className="pf-tag">{a.tag}</span>
            <div className="pf-ov">{a.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
          </div>
          <div className="pf-a1-b">
            <h3>{a.kicker} <i>·</i> {a.name}</h3>
            <p className="pf-p"><strong>{a.lead}</strong> {a.text}</p>
            {a.steps.map((s) => (
              <div className="pf-step" key={s.t}>
                <span className={s.k === "+" ? "o" : ""}>{s.k}</span>
                <div><strong>{s.t}</strong><p>{s.p}</p></div>
              </div>
            ))}
          </div>
        </Rv>

        <Rv className="pf-card pf-a2" delay={0.12} id="pf-dash">
          <h3>{b.kicker} <i>·</i> {b.name}</h3>
          <p className="pf-p lt">{b.text}</p>
          <div className="pf-dl">{b.dash}</div>
          {b.rows.map((r, ri) => (
            <div className={"pf-dr" + (ri ? " m" : "")} key={r.t}>
              <h4>{r.t}</h4>
              <div>{r.s.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
            </div>
          ))}
          <p className="pf-cap">{b.caption}</p>
          <div className="pf-tg">
            <ul>
              {b.targets.map((x, i) => {
                const I = tIcons[i];
                return (
                  <li key={x.n}>
                    <button className={t === i ? "on" : ""} onClick={() => setT(i)}>
                      <i><I /></i>
                      <span><strong>{x.n}</strong><small>{x.s}</small></span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="pf-tgp" key={t}>
              <div className="pf-tgh">
                <i><TI width="26" height="26" /></i>
                <div><h4>{tg.n}</h4>{tg.badge && <em>{tg.badge}</em>}</div>
              </div>
              <p>{tg.p}</p>
              {tg.st && <div className="pf-tgs">{tg.st.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>}
            </div>
          </div>
        </Rv>
      </div>
    </section>
    <Remote />
    </>
  );
}

/* ---------- 3 · remote sensing ---------- */
function Remote() {
  const R = d.remote;
  const [m, setM] = useState(0);
  const [tab, setTab] = useState(0);
  const [cr, con] = useInView(0.4);
  const T = R.tabs[tab];
  const RI = rIcons[tab];
  return (
    <section className="pf-sec alt bot" id="pf-s3">
      <Head eb={R.eyebrow} title={R.title} text={R.text} />
      <div className="pf-rs">
        <Rv className="pf-viewer">
          <span className="pf-vp">{R.maps[m].sat} · {R.maps[m].n}</span>
          <div className="pf-vimg">
            {R.maps.map((x, i) => <img key={x.f} src={x.f} alt={`${x.sat} ${x.n}`} className={i === m ? "on" : ""} loading="lazy" />)}
          </div>
        </Rv>
        <div className="pf-rr">
          <Rv className="pf-mlist" delay={0.1}>
            {R.maps.map((x, i) => (
              <button key={x.f} className={m === i ? "on" : ""} onClick={() => setM(i)}>
                <img src={x.f} alt="" loading="lazy" />
                <span><strong>{x.sat}</strong><em>{x.n}</em></span>
                <small>{String(i + 1).padStart(2, "0")}</small>
              </button>
            ))}
          </Rv>
          <div className="pf-cnt" ref={cr}>
            <div className="pf-cb"><i style={{ flex: 146 }} /><i className="o" /><i className="l" /></div>
            <div className="pf-cn">
              {R.counts.map(([n, l], i) => <div key={l}><b><Count to={n} on={con} /></b><span><i className={["", "o", "l"][i]} />{l}</span></div>)}
            </div>
          </div>
        </div>
      </div>

      <Rv className="pf-rt">
        <div className="pf-rtb" role="tablist">
          {R.tabs.map((x, i) => {
            const I = rIcons[i];
            return (
              <button key={x.name} role="tab" aria-selected={tab === i} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>
                <i><I /></i>
                <span><strong>{x.name}</strong><small>{x.sub}</small></span>
              </button>
            );
          })}
        </div>
        <div className="pf-rtp" key={tab}>
          <div className="pf-rtt">
            <div className="pf-rth"><i><RI /></i><h3>{T.name}</h3></div>
            {T.paras.map((p) => <p key={p} className="pf-p">{p}</p>)}
          </div>
          <div className="pf-th">
            {T.thumbs.map((i) => (
              <button key={i} onClick={() => { setM(i); go("pf-s3"); }} title="Show in viewer">
                <img src={R.maps[i].f} alt={`${R.maps[i].sat} ${R.maps[i].n}`} loading="lazy" />
                <span>{R.maps[i].sat.replace(/ \(.*\)/, "")} · {R.maps[i].n.charAt(0).toLowerCase() + R.maps[i].n.slice(1)}</span>
              </button>
            ))}
          </div>
        </div>
      </Rv>
      <p className="pf-src">{R.source}</p>
    </section>
  );
}

/* ---------- 4 · further exploration ---------- */
function Donut({ areas, total, label, on }) {
  const r = 82, C = 2 * Math.PI * r, sum = areas.reduce((a, x) => a + x.km, 0), gap = 10;
  const [big, unit] = total.split(" ");
  let off = 0;
  return (
    <div className="pf-donut">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {areas.map((a, i) => {
          const len = (a.km / sum) * C, el = (
            <circle key={a.name} cx="100" cy="100" r={r} fill="none" stroke={a.c} strokeWidth="9" strokeLinecap="round"
              strokeDasharray={`${on ? Math.max(len - gap, 0) : 0} ${C}`} strokeDashoffset={-(off + gap / 2)}
              transform="rotate(-90 100 100)" style={{ transition: `stroke-dasharray 1.2s var(--ease) ${0.2 + i * 0.25}s` }} />
          );
          off += len; return el;
        })}
      </svg>
      <div><b>{big}</b><em>{unit}</em><span>{label}</span></div>
    </div>
  );
}

function Further() {
  const F = d.further;
  const [dr, don] = useInView(0.3);
  return (
    <>
    <section className="pf-sec" id="pf-s4">
      <Head eb={F.eyebrow} title={F.title} text={F.text} />
      <div className="pf-fa" ref={dr}>
        <Donut areas={F.areas} total={F.total} label={F.totalLabel} on={don} />
        <div className="pf-lg">
          {F.areas.map((a, i) => (
            <Rv key={a.name} className="pf-li" delay={i * 0.1} style={{ "--c": a.c }}>
              <div className="pf-lh">
                <i />
                <div><small>{a.name}</small><b>≈{a.km}<em>km²</em></b></div>
              </div>
              <div className="pf-lt">
                <div className="pf-chips">{a.chips.map((c) => <span key={c}>{c}</span>)}</div>
                <p>{a.p}</p>
              </div>
            </Rv>
          ))}
        </div>
      </div>
    </section>

    <section className="pf-field">
      <div className="pf-in">
        <Rv className="pf-fh">
          <h3>{F.field.title}</h3>
          <p>{F.field.text}</p>
        </Rv>
        <div className="pf-ph">
          {F.field.photos.map((p, i) => (
            <Rv key={p.f} className="pf-pho" delay={i * 0.1}>
              <img src={p.f} alt={`${p.c}, ${F.field.sub}`} loading="lazy" />
              <em>{F.field.badge}</em>
              <div><strong>{p.c}</strong><small>{F.field.sub}</small></div>
            </Rv>
          ))}
        </div>
        <p className="pf-fcap">{F.field.caption}</p>
      </div>
    </section>

    <section className="pf-sec pf-two-s">
      <div className="pf-two">
        <Rv className="pf-card pf-com">
          <h3>{F.community.title}</h3>
          <div className="pf-bases">
            {F.community.bases.map(([n, s], i) => <div key={n} className={i ? "o" : ""}><b>{n}</b><span>{s}</span></div>)}
          </div>
          <p className="pf-p">{F.community.text}</p>
        </Rv>
        <Rv className="pf-card pf-hol" delay={0.12}>
          <h3>{F.holes.title}</h3>
          <p className="pf-p lt">{F.holes.text}</p>
          <div className="pf-note">{F.holes.note}</div>
        </Rv>
      </div>
    </section>
    </>
  );
}

/* ---------- logos carousel ---------- */
function Logos() {
  const L = d.logos;
  const [i, setI] = useState(3);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setI((x) => (x + 1) % L.items.length), 2800);
    return () => clearInterval(t);
  }, [hover, L.items.length]);
  return (
    <section className="pf-logos">
      <Rv>
        <div className="pf-eb c">{L.eyebrow}</div>
        <h2>{L.title}</h2>
      </Rv>
      <div className="pf-mq" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="pf-trk" style={{ "--i": i }}>
          {L.items.map((x, k) => (
            <button key={x.n} className={"pf-lc" + (k === i ? " on" : "")} onClick={() => setI(k)}>
              {x.img ? <img src={x.img} alt={x.n} /> : <b>{x.n}</b>}
              {x.img ? <span className="u">{x.s}</span> : <span>{x.s}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="pf-dots">{L.items.map((x, k) => <i key={x.n} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    </section>
  );
}

export default function PortfolioPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const hero = {
    ...d.hero,
    extra: (
      <div className="pf-hx">
        <p>{d.lead.text}</p>
        <div className="pf-hb">
          {d.lead.btns.map((b, i) => (
            <button key={b.label} className={i ? "g" : ""} onClick={() => go(b.to)}>{b.label} <span>↓</span></button>
          ))}
        </div>
      </div>
    ),
  };
  return (
    <main className="svp pf">
      <ServicesHero data={hero} />
      <Licences />
      <Profiles />
      <Further />
      <Logos />
    </main>
  );
}
