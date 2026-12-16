import { useEffect, useState } from "react";
import { OrderItem } from "./OrderItem";
import { orders } from "../../data";
import { useBooks } from "../../hooks";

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
      <h2 className="order-list__title">Últimos pedidos</h2>

      {booksLoading || isLoading ? (
        <p className="order-list__status">
          <i
            className="fa-solid fa-spinner fa-spin order-list__spinner"
            aria-hidden="true"
          ></i>
          Cargando pedidos…
        </p>
      ) : userOrders.length === 0 ? (
        <p className="order-list__empty">
          Todavía no has realizado ningún pedido.
        </p>
      ) : (
        <div className="order-list__items">
          {userOrders.map((order) => (
            <OrderItem key={order.id} {...order} />
          ))}
        </div>
      )}
    </section>
  );
};
