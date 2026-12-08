import { Link } from "react-router";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/profile", label: "Perfil" },
];

const socials = [
  { href: "https://instagram.com", label: "Instagram", icon: "fa-instagram" },
  { href: "https://x.com", label: "X", icon: "fa-x-twitter" },
];

export const Footer = () => {
  return (
    <footer className="mt-12 border-text/10 bg-surface text-text">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-8">
        <Link to="/" className="font-serif text-2xl font-black">
          Relatos de Papel
        </Link>

        <nav className="flex gap-8 text-sm text-text/70">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="transition-colors hover:text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-3">
          {socials.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full border border-text/15 transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              <i className={`fa-brands ${icon}`}></i>
            </a>
          ))}
        </div>

        <p className="w-full border-t border-text/10 pt-5 text-center text-xs text-text/50">
          &copy; 2026 Relatos de Papel. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
