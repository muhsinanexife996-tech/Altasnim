import { useEffect, useState } from "react";
import { getContent, apiEnabled } from "./client";
import { navLinks as staticNav, megaServices as staticMega, SHOW_SERVICES } from "../data/content";

/* Set to false to show NO built-in menu when the API is unreachable (the nav stays empty). */
const FALLBACK_TO_BUILT_IN = true;
const EMPTY = { navLinks: [], megaServices: [] };

/* One request per page load, shared by every component that calls useMenus(). */
let cache = null;
let pending = null;

const cap = (s = "") => s.trim().replace(/^./, (c) => c.toUpperCase());
const staticByLabel = Object.fromEntries(staticNav.map((l) => [l.label.toLowerCase(), l]));

/* API -> the shapes the Header already uses: navLinks [{label, href, sub}] and megaServices [{title, text, image, href}] */
function mapMenus(data) {
  if (!Array.isArray(data) || !data.length) return null;
  const nav = data.map((m) => {
    const label = cap(m.name);
    const known = staticByLabel[label.toLowerCase()];
    let href = m.url || "";
    if (m.type === "submenu") href = SHOW_SERVICES ? "/services" : known?.href || "#services";
    /* the CMS currently returns "/" for Capabilities and Our Portfolio; keep the site's own link for those */
    else if ((!href || href === "/") && label.toLowerCase() !== "home" && known) href = known.href;
    return { label, href: href || "/", sub: m.description || known?.sub };
  });
  const svc = data.find((m) => m.type === "submenu" && Array.isArray(m.submenus) && m.submenus.length);
  const mega = svc
    ? svc.submenus.map((s, i) => ({
        title: s.name,
        text: (s.description || "").replace(/\s*\n\s*/g, " "),
        image: s.image || staticMega[i]?.image,
        href: s.url,
      }))
    : null;
  return { navLinks: nav, megaServices: mega };
}

export default function useMenus() {
  const [menus, setMenus] = useState(cache);

  useEffect(() => {
    if (cache || !apiEnabled) return;
    let alive = true;
    pending = pending || getContent("/menus").then(mapMenus).catch(() => null);
    pending.then((m) => { if (m) cache = m; if (alive && m) setMenus(m); });
    return () => { alive = false; };
  }, []);

  return {
    navLinks: menus?.navLinks || (FALLBACK_TO_BUILT_IN ? staticNav : EMPTY.navLinks),
    megaServices: menus?.megaServices || (FALLBACK_TO_BUILT_IN ? staticMega : EMPTY.megaServices),
  };
}
