import { useSearchParams } from "react-router";
import { BookCard } from "../components/books/BookCard";
import { useBooks } from "../hooks/useBooks";

export const CatalogPage = () => {
  const { books, loading } = useBooks();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const title = searchParams.get("title")?.trim() ?? "";

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  }
  const filteredBooks = books.filter((book) => {
    if (category && book.genre !== category) return false;
    if (!title) return true;
    return book.title.toLowerCase().includes(title.toLowerCase());
  });

  return (
    <div className="catalog">
      <header className="catalog__header">
        <h1 className="page-title page-title--lg">
          {title ? `Resultados para "${title}"` : (category ?? "Catálogo")}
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
          {title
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
