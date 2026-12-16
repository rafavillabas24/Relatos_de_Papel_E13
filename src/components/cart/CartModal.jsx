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
      // Botones de "añadir al carrito": el modal sigue abierto y solo se actualiza
      if (target.closest("[data-keep-cart-open]")) return;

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
      className="cart-modal"
    >
      <div className="cart-modal__header">
        <h2 className="cart-modal__title">Carrito</h2>

        <Button
          variant="icon"
          aria-label="Cerrar carrito"
          onClick={closeCart}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </Button>
      </div>

      <hr className="cart-modal__divider" />

      {items.length === 0 ? (
        <div className="cart-modal__empty">
          <i
            className="fa-solid fa-cart-shopping cart-modal__empty-icon"
            aria-hidden="true"
          ></i>
          <p>Tu carrito está vacío.</p>
          <p className="cart-modal__empty-count">(0 artículos)</p>
        </div>
      ) : (
        <>
          <div className="cart-modal__items">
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

          <div className="cart-modal__row">
            <span>Gastos de envío</span>
            <span>Gratis</span>
          </div>

          <div className="cart-modal__row cart-modal__row--total">
            <span>Total</span>
            <span>{cartTotal.toFixed(2)} €</span>
          </div>

          <Link
            to="/checkout"
            onClick={closeCart}
            className="cart-modal__checkout group"
          >
            Comenzar pedido 
            <i
              className="fa-solid fa-arrow-right cart-modal__checkout-icon"
              aria-hidden="true"
            ></i>
          </Link>
        </>
      )}
    </div>
  );
};