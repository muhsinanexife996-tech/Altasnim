import { useEffect, useMemo, useRef } from "react";
import useInViewOnce from "../../hooks/useInViewOnce";
import { processIntro, processSteps, processStats } from "../../data/servicesPage";

const WAVE =
  "M140 175 C215 175 235 105 306 105 C390 105 425 175 500 175 C575 175 610 105 693 105 C770 105 790 175 859 175";

function StatBox({ s, i }) {
  const ref = useRef(null);
  const numRef = useRef(null);
  const seen = useInViewOnce(ref, 0.3);

  useEffect(() => {
    if (!seen) return;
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
      <b><i ref={numRef}>0</i><small>{s.unit}</small></b>
      <span>{s.label}</span>
    </div>
  );
}

export default function ProcessSection() {
  const ref = useRef(null);
  const leadRef = useRef(null);
  const motionRef = useRef(null);
  const go = useInViewOnce(ref, 0.12);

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
    <section ref={ref} className={"svp-pr" + (go ? " in go" : "")} onMouseMove={move}>
      <div className="svp-pbg" aria-hidden="true">
        <div className="svp-grid2" />
        {marks.map((m, i) => (
          <i key={i} className="svp-cx" style={{ left: m.l, top: m.t, "--dl": m.dl }} />
        ))}
      </div>

      <div className="svp-wrap svp-pr-in">
        <div className="svp-hd2">
          <div className="svp-eb svp-rv">{processIntro.eyebrow}</div>
          <h2 className="svp-rv" style={{ "--d": 0.1 }}>{processIntro.title}</h2>
          <p className="svp-sub svp-rv" style={{ "--d": 0.2 }}>{processIntro.sub}</p>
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

          {processSteps.map((s, i) => (
            <div key={s.n} className={"svp-pn " + s.pos} style={{ "--x": s.x + "%", "--y": s.y + "%", "--f": i * 0.25 }}>
              <div className="svp-nd">{s.n}</div>
              <div className="svp-lb"><b>{s.t}</b><small>{s.d}</small></div>
            </div>
          ))}
        </div>

        <div className="svp-sts">
          {processStats.map((s, i) => <StatBox key={s.label} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}