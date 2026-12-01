const P = {
  safe: (<><path d="M28 6l16 6v12c0 12-7 20-16 25C19 44 12 36 12 24V12z" /><path className="o" d="M21 27l5 5 9-10" /><circle cx="28" cy="28" r="2.4" className="o" /></>),
  focus: (<><circle cx="28" cy="28" r="18" /><circle cx="28" cy="28" r="12" /><path className="o" d="M28 21l6 3.5v7L28 35l-6-3.5v-7z" /><path d="M28 6v5M28 45v5M6 28h5M45 28h5M12 12l3.5 3.5M40.5 40.5L44 44M44 12l-3.5 3.5M15.5 40.5L12 44" /></>),
  life: (<><path d="M28 24c-5-7-14-3-14 3 0 6 8 10 14 15 6-5 14-9 14-15 0-6-9-10-14-3z" /><circle className="o" cx="28" cy="25" r="3" /><path d="M8 38l9 3c3 1 5 3 8 5M48 38l-9 3" /></>),
};

/* Placeholder line icons. When you have your real card icons,
   replace the <svg> with <img src=... /> */
export default function ServiceIcon({ name }) {
  return (
    <span className="sv-ic" aria-hidden="true">
      <svg viewBox="0 0 56 56">{P[name]}</svg>
    </span>
  );
}