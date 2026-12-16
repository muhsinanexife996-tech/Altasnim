import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { servicesHero } from "../../data/servicesPage";
import ScrollCue from "../atoms/ScrollCue";

export default function ServicesHero({ data: d = servicesHero }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOn(true), 150);
    const onScroll = () => ref.current?.style.setProperty("--sy", window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  const dust = useMemo(
    () => Array.from({ length: 22 }, (_, i) => {
      const r = Math.sin(i * 97.3) * 0.5 + 0.5, r2 = Math.sin(i * 31.7 + 2) * 0.5 + 0.5;
      return { x: (r * 100).toFixed(0) + "%", s: (2 + r2 * 4).toFixed(1) + "px", d: (7 + r * 8).toFixed(1) + "s", dl: (-r2 * 12).toFixed(1) + "s", dx: ((r2 - 0.5) * 160).toFixed(0) + "px" };
    }), []);

  return (
    <section ref={ref} className={"svp-hero" + (on ? " in" : "")}>
      <div className="svp-hero-bg" style={{ backgroundImage: `url(${d.image})` }} />
      <div className="svp-glow g1" /><div className="svp-glow g2" />
      <div className="svp-dust">
        {dust.map((p, i) => (
          <i key={i} style={{ "--x": p.x, "--s": p.s, "--d": p.d, "--dl": p.dl, "--dx": p.dx }} />
        ))}
      </div>
      <div className="svp-hero-t">
        <h1><span className="svp-ln" style={{ "--k": 0 }}><b>{d.title}</b></span></h1>
        {d.crumb ? (
          <nav className="np-crumb" aria-label="Breadcrumb">
            <Link to={d.crumb.href}>{d.crumb.label}</Link><span>/</span><em>{d.crumb.current}</em>
          </nav>
        ) : (
          <p><span className="svp-ln" style={{ "--k": 1 }}><b>{d.subtitle}</b></span></p>
        )}
        {d.extra}
      </div>
      <ScrollCue />
    </section>
  );
}