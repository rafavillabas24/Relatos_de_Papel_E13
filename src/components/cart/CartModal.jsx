import { useEffect, useRef } from "react";
import { CartItem } from "./CartItem";
import { useCart } from "../../hooks/useCart";
import {Link} from "react-router";
import {Button} from "../Button";

export const CartModal = () => {
  const {
    items,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    isCartOpen,
    closeCart,
    cartMessages,
  } = useCart();

  const cartRef = useRef(null);

  const cartTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    if (!isCartOpen) return;

    const handlePointerDown = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;
      if (cartRef.current && cartRef.current.contains(target)) return;
      if (target.closest("[data-cart-toggle]")) return;

      closeCart();
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      ref={cartRef}
      className="fixed top-18 right-2 z-50 flex max-h-[calc(100vh_-_5rem)] w-85 flex-col overflow-hidden rounded-xl bg-surface/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out starting:scale-95 starting:opacity-0"
    >
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-bold">Carrito</h2>

        <Button
          variant="icon"
          aria-label="Cerrar carrito"
          onClick={closeCart}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </Button>
      </div>

      <hr className="my-2 border-text/25" />

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-text/50">
          <i
            className="fa-solid fa-cart-shopping text-5xl"
            aria-hidden="true"
          ></i>
          <p>Tu carrito está vacío.</p>
          <p className="text-sm">(0 artículos)</p>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-2">
            {items.map((book) => (
              <CartItem
                key={book.id}
                title={book.title}
                author={book.author}
                price={book.price}
                imageUrl={book.imageUrl}
                quantity={book.quantity}
                message={cartMessages[book.id]}
                onIncrease={() => addToCart(book)}
                onDecrease={() => decreaseQuantity(book.id)}
                onRemove={() => removeFromCart(book.id)}
              />
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t border-text/15 pt-3">
            <span>Gastos de envío</span>
            <span>Gratis</span>
          </div>

          <div className="mt-4 flex justify-between border-t border-text/15 pt-3 font-bold">
            <span>Total</span>
            <span>{cartTotal.toFixed(2)} €</span>
          </div>

          <Link
            to="/checkout"
            onClick={closeCart}
            className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-hover hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Comenzar pedido 
            <i
              className="fa-solid fa-arrow-right transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            ></i>
          </Link>
        </>
      )}
    </div>
  );
};