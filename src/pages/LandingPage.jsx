import { BookCard } from "../components/books/BookCard";
import { useBooks } from "../hooks/useBooks";
import { Hero } from "../components/landing/Hero";
import { Section } from "../components/landing/Section";
import { Link } from "react-router";

const categories = [
  { name: "Novela", icon: "fa-book" },
  { name: "Fantasía", icon: "fa-dragon" },
  { name: "Ciencia ficción", icon: "fa-rocket" },
  { name: "Misterio", icon: "fa-magnifying-glass" },
  { name: "Romance", icon: "fa-heart" },
  { name: "Historia", icon: "fa-landmark" },
];

export const LandingPage = () => {
  const { books } = useBooks();

  return (
    <div className="landing">
      {/* Hero */}
      <Hero books={books} />

      {/* Libros destacados */}
      <Section
        title="Libros destacados"
        subtitle="Explora nuestra selección de libros más populares y recomendados."
      >
        <div className="featured-grid">
          {books.slice(0, 5).map((book, index) => (
            <div
              key={book.id}
              className={index >= 3 ? "featured-grid__item--extra" : undefined}
            >
              <BookCard {...book} />
            </div>
          ))}
        </div>
      </Section>

      {/* Categorías */}
      <Section
        title="Categorías"
        subtitle="Descubre libros por género y encuentra tu próxima lectura favorita."
      >
        <div className="category-grid">
          {categories.map(({ name, icon }) => (
            <Link
              key={name}
              to={`/catalogo?categoria=${encodeURIComponent(name)}`}
              className="category-card group"
            >
              <span className="category-card__icon">
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
              </span>
              <span className="category-card__name">{name}</span>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
};
