import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../Button";
import { BookCover } from "../books/BookCover";
import heroImage from "../../assets/landing/hero-img.jpg";

export const Hero = ({ books }) => {
  // Posición aleatoria (0-1) fijada al montar, para que no cambie en cada render
  const [randomStart] = useState(Math.random);
  const start = Math.floor(randomStart * Math.max(books.length - 2, 0));
  const heroBooks = books.slice(start, start + 3);
  const navigate = useNavigate();

  return (
    <section
      className="bg-cover bg-center px-4 md:px-14 xl:px-24"
      style={{
        backgroundImage: `
            linear-gradient(rgb(65 79 53 / 0.88), rgb(65 79 53 / 0.88)),
            url(${heroImage})
          `,
      }}
    >
      <div className="mx-auto px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Hero content */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight text-background">
              Tu próxima historia empieza aquí
            </h1>

            <p className="max-w-lg text-background/85 text-base sm:text-lg leading-relaxed">
              Descubre una amplia selección de libros y encuentra tu próxima
              lectura favorita.
            </p>

            <Button
              text="Explorar libros"
              onClick={() => navigate("/catalogo")}
              variant="secondary"
            />
          </div>

          {/* Hero book covers */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 py-4">
            {heroBooks.map((book) => (
              <div
                key={book.id}
                className="
                    w-28 lg:w-42 xl:w-52
                    transition-all duration-300 ease-out
                    hover:-translate-y-3 hover:scale-105
                    motion-reduce:transition-none
                  "
              >
                <BookCover
                  src={book.imageUrl}
                  alt={book.title}
                  loading="eager"
                  className="shadow-xl  "
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
