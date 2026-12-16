
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { contactLink, footer, SHOW_SERVICES } from "../../data/content";
import useMenus from "../../api/useMenus";

const Cta = ({ onClick }) => (
  <Link className="hd-cta" to={contactLink.href} onClick={onClick}>
    <span className="hd-lbl">{contactLink.label}</span>
  </Link>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Header() {
  const { navLinks, megaServices } = useMenus();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [mega, setMega] = useState(false);
  const [sub, setSub] = useState(false);
  const closeT = useRef(null);
  const { pathname } = useLocation();
  const onContact = pathname.startsWith("/contact");
  const onServices = pathname.startsWith("/services");
  const onNews = pathname.startsWith("/news");
  const onProjects = pathname.startsWith("/projects");
  const onAbout = pathname.startsWith("/about");
  const onPortfolio = pathname.startsWith("/portfolio");
const target = (l) => (l.href.startsWith("/") ? l.href : "/" + l.href);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => {
    const f = () => window.innerWidth > 1000 && setOpen(false);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const openMega = () => { clearTimeout(closeT.current); setMega(true); };
  const closeMega = () => { clearTimeout(closeT.current); closeT.current = setTimeout(() => setMega(false), 380); };
  const hideMega = () => { clearTimeout(closeT.current); setMega(false); };
  useEffect(() => {
    const k = (e) => e.key === "Escape" && hideMega();
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); clearTimeout(closeT.current); };
  }, []);
  useEffect(() => { hideMega(); }, [pathname]);
  useEffect(() => { if (!open) setSub(false); }, [open]);

  const go = (i) => { setActive(i); setOpen(false); hideMega(); };
  const isSvc = (i) => SHOW_SERVICES && navLinks[i].href === "/services";
  const num = (i) => String(i + 1).padStart(2, "0");
 const isAct = (i) => {
  if (onContact) return false;
  const h = navLinks[i].href;
  if (h === "/services") return onServices;
  if (h === "/news") return onNews;
  if (h === "/projects") return onProjects;
  if (h === "/about") return onAbout;
  if (h === "/portfolio") return onPortfolio;
  return !onServices && !onNews && !onProjects && !onAbout && !onPortfolio && active === i;
};

  return (
    <header className={`hd${scrolled ? " sc" : ""}${open ? " open" : ""}`}>
      <div className="hd-bar">
        <Link className="hd-logo" to="/#home" aria-label="Al Tasnim Gulf Ltd" onClick={() => setOpen(false)}>
          <img src={import.meta.env.BASE_URL + "images/logo.png"} alt="Al Tasnim Gulf Ltd" />
        </Link>

        <div className="hd-rt">
          <nav className="hd-nav" aria-label="Main">
            {navLinks.map((l, i) =>
              isSvc(i) ? (
                <div key={l.label} className="hd-sv" style={{ "--n": i }}
                     onMouseEnter={openMega} onMouseLeave={closeMega}
                     onFocus={openMega}
                     onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeMega(); }}>
                  <Link to={target(l)} style={{ "--n": i }}
                        className={`hd-lk${isAct(i) ? " act" : ""}${mega ? " mg-on" : ""}`}
                        aria-haspopup="true" aria-expanded={mega} onClick={() => go(i)}>
                    {l.label}
                    <svg className="hd-car" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6"
                            strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              ) : (
                <Link key={l.label} to={target(l)} style={{ "--n": i }}
                      className={`hd-lk${isAct(i) ? " act" : ""}`} onClick={() => go(i)}>
                  {l.label}
                </Link>
              )
            )}
          </nav>
          <Cta />
        </div>

        <button className="hd-burger" aria-label="Menu" aria-expanded={open}
                onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </div>

      {SHOW_SERVICES && (
        <div className={`hd-mg${mega ? " on" : ""}`} onMouseEnter={openMega} onMouseLeave={closeMega}
             onFocus={openMega}
             onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeMega(); }}>
          <div className="mg-in" role="menu" aria-label="Services">
            <div className="mg-g">
              {megaServices.map((m, k) => (
                <Link key={m.title} to={m.href} className="mg-c" role="menuitem"
                      style={{ "--i": k }} tabIndex={mega ? 0 : -1} onClick={hideMega}>
                  <span className="mg-im" style={{ backgroundImage: `url(${m.image})` }} />
                  <span className="mg-no">{num(k)}</span>
                  <span className="mg-ar"><Arrow /></span>
                  <span className="mg-tx">
                    <h4>{m.title}</h4>
                    <p>{m.text}</p>
                    <em className="mg-ex">Explore service <Arrow /></em>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className={`hd-dim${mega ? " on" : ""}`} aria-hidden="true" />

      <div className="hd-mnu">
        <ul className="hd-ml">
          {navLinks.map((l, i) => (
            <li key={l.label} className={isSvc(i) ? "hd-li-sv" : undefined}>
              <Link className={`hd-mi${isAct(i) ? " act" : ""}`} to={target(l)}
                    style={{ "--n": i }} onClick={() => go(i)}>
                <span className="hd-mn">{num(i)}</span>
                <span className="hd-mt">{l.label}{l.sub && <small>{l.sub}</small>}</span>
                <span className="hd-mr">{isSvc(i) ? <b className="hd-pm">{sub ? "\u2212" : "+"}</b> : <Arrow />}</span>
              </Link>
              {isSvc(i) && (
                <>
                  <button type="button" className="hd-mx" aria-label="Show services"
                          aria-expanded={sub} onClick={() => setSub((v) => !v)} />
                  <div className={`hd-sub${sub ? " on" : ""}`}>
                    <ul>
                      {megaServices.map((m, k) => (
                        <li key={m.title} style={{ "--k": k }}>
                          <Link to={m.href} onClick={() => go(i)} tabIndex={sub ? 0 : -1}>
                            <span className="hd-st" style={{ backgroundImage: `url(${m.image})` }} />
                            <span className="hd-sx"><small>{num(k)}</small>{m.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        <div className="hd-mf">
          <Cta onClick={() => setOpen(false)} />
          {footer?.social && (
            <div className="hd-soc">
              {footer.social.map((s) => (
                <a key={s.name} href={s.href} aria-label={s.name}
                   target="_blank" rel="noreferrer">{s.name.slice(0, 2)}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}