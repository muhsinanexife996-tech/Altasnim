import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useInViewOnce from "../../hooks/useInViewOnce";
import { processIntro, processSteps, processStats } from "../../data/servicesPage";

/* wave through n evenly spaced stops (alternating low / high) */
function wavePath(n) {
  const gap = 810 / (n - 1), off = Math.round(gap * 0.407);
  const X = (i) => Math.round(95 + gap * i), Y = (i) => (i % 2 ? 105 : 175);
  let d = `M${X(0)} ${Y(0)}`;
  for (let i = 1; i < n; i++) d += ` C${X(i - 1) + off} ${Y(i - 1)} ${X(i) - off} ${Y(i)} ${X(i)} ${Y(i)}`;
  return d;
}

function StepModal({ steps, idx, vis, onClose, onGo }) {
  const s = steps[idx];
  const n = steps.length;
  const closeRef = useRef(null);
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onGo((idx + 1) % n);
      if (e.key === "ArrowLeft") onGo((idx + n - 1) % n);
    };
    window.addEventListener("keydown", k);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", k);
  }, [idx, n, onClose, onGo]);
  const num = String(s.n).padStart(2, "0");
  return createPortal(
    <div className={"svp-md" + (vis ? " on" : "")} onClick={onClose}>
      <div className="svp-mdc" role="dialog" aria-modal="true" aria-label={s.t} onClick={(e) => e.stopPropagation()}>
        <div className="svp-mdg" aria-hidden="true" />
        <button ref={closeRef} type="button" className="svp-mdx" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="svp-mdi" key={idx}>
          <div className="svp-mdn">{num}</div>
          <h3>{s.t}</h3>
          <i className="svp-mdl" />
          {s.p.map((t, k) => <p key={k}>{t}</p>)}
        </div>
        <div className="svp-mdf">
          <span>{num} / {String(n).padStart(2, "0")}</span>
          <button type="button" aria-label="Previous" onClick={() => onGo((idx + n - 1) % n)}>&larr;</button>
          <button type="button" aria-label="Next" onClick={() => onGo((idx + 1) % n)}>&rarr;</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function StatBox({ s, i }) {
  const ref = useRef(null);
  const numRef = useRef(null);
  const seen = useInViewOnce(ref, 0.3);

  useEffect(() => {
    if (!seen || s.value == null) return;
    const t0 = performance.now();
    let raf;
    const f = (t) => {
      const k = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
      if (numRef.current)
        numRef.current.textContent = (s.value * e).toLocaleString("en-US", { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals });
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [seen, s]);

  return (
    <div ref={ref} className={"svp-st" + (seen ? " in" : "")} style={{ "--i": i }}>
      <svg aria-hidden="true">
        <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" />
      </svg>
      {s.value == null
        ? <b className="svp-st-t">{s.title}</b>
        : <b><i ref={numRef}>0</i><small>{s.unit}</small></b>}
      <span>{s.label}</span>
    </div>
  );
}

export default function ProcessSection({ intro = processIntro, steps = processSteps, stats = processStats }) {
  const WAVE = useMemo(() => wavePath(steps.length), [steps.length]);
  const ref = useRef(null);
  const leadRef = useRef(null);
  const motionRef = useRef(null);
  const go = useInViewOnce(ref, 0.12);
  const [idx, setIdx] = useState(-1);
  const [vis, setVis] = useState(false);
  const closing = useRef(null);

  const openStep = (i) => {
    clearTimeout(closing.current);
    setIdx(i);
    setTimeout(() => setVis(true), 20);
  };
  const closeStep = useCallback(() => {
    setVis(false);
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setIdx(-1), 450);
  }, []);
  useEffect(() => {
    document.body.style.overflow = idx >= 0 ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [idx]);

  /* glowing head that travels with the line while it draws */
  useEffect(() => {
    if (!go) return;
    const t = setTimeout(() => {
      leadRef.current?.classList.add("run");
      motionRef.current?.beginElement?.();
    }, 300);
    return () => clearTimeout(t);
  }, [go]);

  /* cursor-lit grid */
  const move = (e) => {
    const el = ref.current, r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };

  const marks = useMemo(() => {
    const rn = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
    return Array.from({ length: 16 }, (_, i) => ({
      l: Math.round(rn(i, 4) * 20) * 5 + "%",
      t: Math.round(rn(i, 5) * 18) * 5.5 + "%",
      dl: (rn(i, 6) * 4).toFixed(1) + "s",
    }));
  }, []);

  return (
    <section id="process" ref={ref} className={"svp-pr" + (go ? " in go" : "")} onMouseMove={move}>
      <div className="svp-pbg" aria-hidden="true">
        <div className="svp-grid2" />
        {marks.map((m, i) => (
          <i key={i} className="svp-cx" style={{ left: m.l, top: m.t, "--dl": m.dl }} />
        ))}
      </div>

      <div className="svp-wrap svp-pr-in">
        <div className="svp-hd2">
          <div className="svp-eb svp-rv">{intro.eyebrow}</div>
          <h2 className="svp-rv" style={{ "--d": 0.1 }}>{intro.title}</h2>
          <p className="svp-sub svp-rv" style={{ "--d": 0.2 }}>{intro.sub}</p>
        </div>

        <div className="svp-pw">
          <i className="svp-flash" />
          <svg viewBox="0 0 1000 290" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <mask id="svpMask" maskUnits="userSpaceOnUse" x="-20" y="-40" width="1040" height="360">
                <path className="svp-mk" pathLength="1" d={WAVE} />
              </mask>
            </defs>
            <g mask="url(#svpMask)">
              <path className="svp-band" d={WAVE} />
              <path id="svpWave" className="svp-dots" d={WAVE} />
            </g>
            <circle className="svp-trk" r="6">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#svpWave" /></animateMotion>
            </circle>
            <circle className="svp-trk" r="4">
              <animateMotion dur="10s" begin="-3s" repeatCount="indefinite"><mpath href="#svpWave" /></animateMotion>
            </circle>
            <circle className="svp-trk" r="3">
              <animateMotion dur="5s" begin="-1.5s" repeatCount="indefinite"><mpath href="#svpWave" /></animateMotion>
            </circle>
            <circle ref={leadRef} className="svp-lead-dot" r="7">
              <animateMotion ref={motionRef} dur="3.2s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .6 1">
                <mpath href="#svpWave" />
              </animateMotion>
            </circle>
          </svg>

          {steps.map((s, i) => (
            <div key={s.n} className={"svp-pn " + s.pos} style={{ "--x": s.x + "%", "--y": s.y + "%", "--f": i / (steps.length - 1) }}
                 onClick={() => openStep(i)}>
              <div className="svp-nd" role="button" tabIndex={0} aria-label={s.t}
                   onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), openStep(i))}>{s.n}</div>
              <div className="svp-lb">
                <b>{s.t}</b><small>{s.d}</small>
                <button type="button" className="svp-pl" aria-label={"Read more: " + s.t}><span /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="svp-sts">
          {stats.map((s, i) => <StatBox key={s.label} s={s} i={i} />)}
        </div>
      </div>
      {idx >= 0 && <StepModal steps={steps} idx={idx} vis={vis} onClose={closeStep} onGo={setIdx} />}
    </section>
  );
}