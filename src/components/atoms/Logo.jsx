export default function Logo({ src = `${import.meta.env.BASE_URL}images/logo.png`, alt = "Al Tasnim Gulf Ltd" }) {
  return (
    <a className="logo" href="#home" aria-label={`${alt} - home`}>
      <img src={src} alt={alt} />
    </a>
  );
}