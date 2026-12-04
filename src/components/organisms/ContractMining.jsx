import { useEffect, useRef, useState } from "react";
import useInViewOnce from "../../hooks/useInViewOnce";
import { contractMining as d } from "../../data/servicesPage";

const STEP_MS = 4500;

export default function ContractMining() {
  const ref = useRef(null);
  const seen = useInViewOnce(ref, 0.15);
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const hovering = useRef(false);

  /* rows open one after another until the visitor clicks one */
  useEffect(() => {
    if (!seen || !auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!hovering.current) setOpen((o) => (o + 1) % d.items.length);
    }, STEP_MS);
    return () => clearInterval(t);
  }, [seen, auto]);

  const pick = (i) => { setOpen((o) => (o === i ? -1 : i)); setAuto(false); };
  const no = (i) => String(i + 1).padStart(2, "0");

  return (
    <section id="contract-mining" ref={ref} className={"svp-cm" + (seen ? " in" : "")}>
      <div className="svp-wrap">
        <p className="svp-cm-lead svp-rv">{d.lead}</p>
        <ul
          className="svp-cm-list"
          onMouseEnter={() => { hovering.current = true; }}
          onMouseLeave={() => { hovering.current = false; }}
        >
          {d.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.t} className={"svp-cm-r" + (on ? " on" : "") + (on && auto ? " auto" : "")} style={{ "--i": i }}>
                <button
                  type="button"
                  className="svp-cm-h"
                  aria-expanded={on}
                  aria-controls={"svp-cm-" + i}
                  onClick={() => pick(i)}
                >
                  <i>{no(i)}</i>
                  <b>{it.t}</b>
                  <em aria-hidden="true">{on ? "\u2212" : "+"}</em>
                </button>
                <div className="svp-cm-b" id={"svp-cm-" + i} role="region" aria-hidden={!on}>
                  <div className="svp-cm-bi">
                    <div className="svp-cm-t">
                      {it.p.map((t, k) => <p key={k}>{t}</p>)}
                    </div>
                  </div>
                </div>
                <span className="svp-cm-pg" aria-hidden="true" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
