import { useSearchParams } from "react-router";
import { BookCard } from "../components/books/BookCard";
import { useBooks } from "../hooks/useBooks";

export const CatalogPage = () => {
  const { books, loading } = useBooks();
  const [searchParams] = useSearchParams();
  const categoria = searchParams.get("categoria");
  const titulo = searchParams.get("titulo")?.trim() ?? "";

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  }
  const filteredBooks = books.filter((book) => {
    if (categoria && book.genre !== categoria) return false;
    if (!titulo) return true;
    return book.title.toLowerCase().includes(titulo.toLowerCase());
  });

  return (
    <div className="catalog">
      <header className="catalog__header">
        <h1 className="page-title page-title--lg">
          {titulo ? `Resultados para "${titulo}"` : (categoria ?? "Catálogo")}
        </h1>
        <p className="catalog__count">
          {filteredBooks.length}{" "}
          {filteredBooks.length === 1
            ? "libro disponible"
            : "libros disponibles"}
        </p>
      </header>

      {filteredBooks.length === 0 ? (
        <p className="catalog__empty">
          {titulo
            ? "No se han encontrado libros con ese título."
            : "No hay libros en esta categoría."}
        </p>
      ) : (
        <div className="catalog__grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </div>
  );
};
