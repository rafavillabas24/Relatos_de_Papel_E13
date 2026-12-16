import { useEffect, useState } from "react";
import { OrderItem } from "./OrderItem";
import { orders } from "../../data/mockData";
import { useBooks } from "../../hooks/useBooks";

const MAX_ORDERS = 5;

// Simula una petición al back-end: últimos pedidos del usuario con sus libros.
const fetchLastOrders = (userId, books) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const result = orders
        .filter((order) => order.userId === userId)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, MAX_ORDERS)
        .map((order) => {
          const items = order.items
            .map(({ bookId, quantity }) => ({
              book: books.find((b) => b.id === bookId),
              quantity,
            }))
            .filter(({ book }) => book);
          const total = items.reduce(
            (sum, { book, quantity }) => sum + book.price * quantity,
            0,
          );
          return { ...order, items, total };
        });
      resolve(result);
    }, 400);
  });

export const OrderList = ({ userId }) => {
  const [userOrders, setUserOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { books, loading: booksLoading } = useBooks();

  useEffect(() => {
    // Los pedidos necesitan los libros para mostrar sus datos y calcular el total
    if (booksLoading) return;

    let ignore = false;
    fetchLastOrders(userId, books).then((data) => {
      if (!ignore) {
        setUserOrders(data);
        setIsLoading(false);
      }
    });
    return () => {
      ignore = true;
    };
  }, [userId, books, booksLoading]);

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">Últimos pedidos</h2>

      {booksLoading || isLoading ? (
        <p className="text-text-muted">
          <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i>
          Cargando pedidos…
        </p>
      ) : userOrders.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-text-muted">
          Todavía no has realizado ningún pedido.
        </p>
      ) : (
        <div className="space-y-4">
          {userOrders.map((order) => (
            <OrderItem key={order.id} {...order} />
          ))}
        </div>
      )}
    </section>
  );
};
