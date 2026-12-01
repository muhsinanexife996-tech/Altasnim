import { useRef } from "react";
import useInViewOnce from "../../hooks/useInViewOnce";
import ServiceIcon from "../atoms/ServiceIcons";
import { serviceCards } from "../../data/servicesPage";

export default function ServiceCards() {
  const ref = useRef(null);
  const seen = useInViewOnce(ref);
  return (
    <section className="svp-wrap">
      <div ref={ref} className={"svp-cds" + (seen ? " in" : "")}>
        {serviceCards.map((c, i) => (
          <article key={c.no} className="svp-cd svp-rv" style={{ "--i": i }}>
            <div className="svp-no">{c.no}</div>
            <ServiceIcon name={c.icon} />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}