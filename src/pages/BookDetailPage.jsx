import { useParams } from "react-router";
import { Button } from "../components/Button";
import { books } from "../data/books";
import { useCart } from "../hooks/useCart";

// añadido lo básico para que funcione el CARRITO (versión mínima!!)

export const BookDetailPage = () => {
  const { id } = useParams(); // obtenemos el id del libro desde la URL
  const book = books.find((item) => item.id === Number(id));
  const { addToCart } = useCart();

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
