import { useParams } from "react-router";
import { Button } from "../components/Button";
import { useBooks } from "../hooks/useBooks";
import { useCart } from "../hooks/useCart";

// añadido lo básico para que funcione el CARRITO (versión mínima!!)

export const BookDetailPage = () => {
  const { id } = useParams(); // obtenemos el id del libro desde la URL
  const { books, loading } = useBooks();
  const book = books.find((item) => item.id === Number(id));
  const { addToCart } = useCart();

  if (loading) {
    return <p className="p-6">Cargando libro…</p>;
  }

  if (!book) {
    return <p>Libro no encontrado.</p>;
  }

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <p>{book.author}</p>

      <Button onClick={() => addToCart(book)}>
        Añadir al carrito
      </Button>
    </section>
  );
};
