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
    <div className="flex flex-col gap-12">
      {/* Hero */}
      <Hero books={books} />

      {/* Libros destacados */}
      <Section
        title="Libros destacados"
        subtitle="Explora nuestra selección de libros más populares y recomendados."
      >
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {books.slice(0, 5).map((book, index) => (
            <div key={book.id} className={index >= 3 ? "hidden lg:block" : ""}>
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
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(({ name, icon }) => (
            <Link
              key={name}
              to={`/catalogo?categoria=${encodeURIComponent(name)}`}
              className="group flex flex-col items-center gap-3 rounded-xl   bg-surface px-4 py-6 text-center text-text transition hover:bg-primary hover:text-white hover:shadow-lg motion-reduce:transition-none"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-surface/80 group-hover:text-primary group-hover:shadow-sm motion-reduce:transition-none">
                <i
                  className={`fa-solid ${icon} text-xl`}
                  aria-hidden="true"
                ></i>
              </span>
              <span className="text-sm font-semibold">{name}</span>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
};
