import { useRef } from "react";
import useInViewOnce from "../../hooks/useInViewOnce";
import { servicesOverview } from "../../data/servicesPage";

export default function ServicesOverview({ data: d = servicesOverview }) {
  const ref = useRef(null);
  const imRef = useRef(null);
  const seen = useInViewOnce(ref);

  const move = (e) => {
    const el = imRef.current, r = el.getBoundingClientRect();
    el.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 9 + "deg");
    el.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 7 + "deg");
  };
  const leave = () => { imRef.current.style.setProperty("--rx", "0deg"); imRef.current.style.setProperty("--ry", "0deg"); };

  return (
    <section id="overview" ref={ref} className={"svp-ov" + (seen ? " in" : "")}>
      <div className="svp-wrap svp-ov-g">
        <div>
          <div className="svp-eb svp-rv">{d.eyebrow}</div>
          <h2>{d.titleLines.map((t, i) => (<span key={i} className="svp-ln"><b>{t}</b></span>))}</h2>
          <span className="svp-ul" />
          <p className="svp-lead svp-rv" style={{ "--d": 0.3 }}>{d.lead}</p>
          {d.paragraphs.map((p, i) => (
            <p key={i} className="svp-s svp-rv" style={{ "--d": 0.42 + i * 0.12 }}>{p}</p>
          ))}
        </div>
        <div ref={imRef} className="svp-ov-im" onMouseMove={move} onMouseLeave={leave}>
          <div className="svp-ov-ph">
            <i style={{ backgroundImage: `url(${d.image})` }} />
            <span className="svp-ov-tag">{d.tag}</span>
          </div>
        </div>
      </div>
    </section>
  );
}