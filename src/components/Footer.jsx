import { Link } from "react-router";

const socials = [
  { href: "https://instagram.com", label: "Instagram", icon: "fa-instagram" },
  { href: "https://x.com", label: "X", icon: "fa-x-twitter" },
];

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link to="/home" className="site-footer__brand">
          Relatos de Papel
        </Link>

        <div className="site-footer__socials">
          {socials.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="site-footer__social"
            >
              <i className={`fa-brands ${icon}`}></i>
            </a>
          ))}
        </div>

        <p className="site-footer__copy">
          &copy; 2026 Relatos de Papel. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
