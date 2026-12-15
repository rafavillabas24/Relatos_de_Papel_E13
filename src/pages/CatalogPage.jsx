import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { books } from "../data";
import { BookCard } from "../components/books";

export const CatalogPage = () => {
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const categoria = searchParams.get("categoria");
  const search = searchParams.get("search");

  const heading = search
    ? `Resultados para "${search}"`
    : categoria || "Todos los libros";

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // Simula un retraso de 800 ms

    return () => clearTimeout(timer);
  }, [categoria, search]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 rounded-full border-4 border-gray-300 border-t-primary animate-spin" />
      </div>
    );
  }
  const filteredBooks = categoria
    ? books.filter((book) => book.genre === categoria)
    : search
      ? books.filter((book) =>
          book.title.toLowerCase().includes(search.toLowerCase()),
        )
      : books;

  return (
    <div className="flex flex-col gap-8 px-10 sm:px-14 md:px-24 lg:px-30 xl:px-40 py-12">
      <header className="mx-4 border-b border-text/10 pb-4">
        <h1 className="text-3xl sm:text-4xl font-serif text-text">{heading}</h1>
        <p className="mt-1 text-text/75">
          {filteredBooks.length}{" "}
          {filteredBooks.length === 1
            ? "libro disponible"
            : "libros disponibles"}
        </p>
      </header>

      {filteredBooks.length === 0 ? (
        <p className="text-text/75">No hay libros en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </div>
  );
};
