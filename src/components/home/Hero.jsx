import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "../Button";
import { BookCover } from "../books";
import heroImage from "../../assets/home/hero-img.jpg";

export const Hero = ({ books }) => {
  // Posición aleatoria (0-1) fijada al montar, para que no cambie en cada render
  const [randomStart] = useState(Math.random);
  const start = Math.floor(randomStart * Math.max(books.length - 2, 0));
  const heroBooks = books.slice(start, start + 3);
  const navigate = useNavigate();

  return (
    // La imagen de fondo con su degradado se define en .hero (App.css)
    <section
      className="hero"
      style={{
        backgroundImage: `
          linear-gradient(rgb(65 79 53 / 0.88), rgb(65 79 53 / 0.88)),
          url(${heroImage})
        `,
      }}
    >
      <div className="hero__inner">
        <div className="hero__grid">
          {/* Hero content */}
          <div className="hero__content">
            <h1 className="hero__title">Tu próxima historia empieza aquí</h1>

            <p className="hero__text">
              Descubre una amplia selección de libros y encuentra tu próxima
              lectura favorita.
            </p>

            <Button
              text="Explorar libros"
              onClick={() => navigate("/catalog")}
              variant="secondary"
            />
          </div>

          {/* Hero book covers */}
          <div className="hero__covers">
            {heroBooks.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="hero__cover-wrap"
              >
                <BookCover
                  src={book.imageUrl}
                  alt={book.title}
                  loading="eager"
                  className="hero__cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
