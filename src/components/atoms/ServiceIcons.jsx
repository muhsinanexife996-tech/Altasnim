const FILES = { safe: "icon-safe.png", focus: "icon-focus.png", life: "icon-life.png" };

/* Card icons cut from the design. Replace the PNG files in public/images/ with your own artwork any time. */
export default function ServiceIcon({ name }) {
  return (
    <span className="svp-ic" aria-hidden="true">
      <img src={import.meta.env.BASE_URL + "images/" + FILES[name]} alt="" />
    </span>
  );
}
