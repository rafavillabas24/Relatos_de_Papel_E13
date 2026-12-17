import { Link } from "react-router";
import logo from "../assets/logo.jpg";
export const LandingPage = () => {
  const benefits = [
    {
      name: "Amplia selección de libros",
      icon: "fa-book",
    },
    {
      name: "Precios competitivos",
      icon: "fa-tags",
    },
    {
      name: "Envío rápido y seguro",
      icon: "fa-truck",
    },
    {
      name: "Atención al cliente excepcional",
      icon: "fa-headset",
    },
    {
      name: "Compra segura y protegida",
      icon: "fa-shield-halved",
    },
    {
      name: "Ofertas y novedades constantes",
      icon: "fa-gift",
    },
  ];
  return (
    <main className="landing-page">
      <Link
        to="/"
        aria-label="Relatos de Papel, inicio"
        className="landing-page__logo-link"
      >
        <img src={logo} alt="Relatos de Papel" className="landing-page__logo" />
      </Link>

      <section className="landing-page__content">
        <p className="landing-page__eyebrow">Bienvenido a Relatos de Papel</p>
        <h1 className="landing-page__title">Entra en nuestra librería</h1>
        <p className="landing-page__text">
          Recorre la tienda, descubre libros destacados y encuentra lecturas
          para disfrutar a tu ritmo.
        </p>
      </section>

      <section className="landing-page__featured">
        <h2 className="landing-page__featured-text">
          Descubre los beneficios de comprar en nuestra librería.
        </h2>
        <div className="category-grid">
          {benefits.map(({ name, icon }) => (
            <div key={name} className="category-card group">
              <span className="category-card__icon">
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
              </span>
              <span className="category-card__name">{name}</span>
            </div>
          ))}
        </div>
        <Link to="/home" className="btn btn--primary">
          Visitar la tienda
        </Link>
      </section>
    </main>
  );
};
