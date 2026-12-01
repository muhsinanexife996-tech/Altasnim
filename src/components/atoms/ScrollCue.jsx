import { useEffect, useRef, useState } from "react";
import "../../styles/scrollcue.css";

/* Animated "SCROLL" cue for any page banner.
   Put it as the LAST child inside the banner element (the banner must have position: relative).
   Click = smooth scroll to just below the banner. It fades away once the page is scrolled. */
export default function ScrollCue({ label = "Scroll" }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const f = () => setGone(window.scrollY > 80);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const go = () => {
    const banner = ref.current?.parentElement;
    const y = banner ? banner.getBoundingClientRect().bottom + window.scrollY : window.innerHeight;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <button ref={ref} type="button" className={"scue" + (gone ? " gone" : "")} onClick={go} aria-label="Scroll down">
      <span className="scue-t">{label}</span>
      <span className="scue-l" />
    </button>
  );
}
