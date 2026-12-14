import { CartItem } from "./CartItem";
import { useCart } from "../../hooks/useCart"; // usamos el contexto del carrito para acceder a los items y funciones de agregar/
import { useEffect, useRef } from "react"; // hooks

export const CartModal = ({ }) => {
  const { items, addToCart, removeFromCart, isCartOpen, closeCart } = useCart();
  const cartRef = useRef(null);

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
    <div ref={cartRef} className="fixed top-18 right-2 z-50 w-85 origin-top-right rounded-xl bg-surface/80 backdrop-blur-sm p-4 shadow-lg transition-all duration-300 ease-out starting:scale-95 starting:opacity-0">
      <h2 className="mb-2 text-lg font-bold">Carrito</h2>
      <hr className="my-2 border-text/25" />

      {items.length === 0 ? (
        <p className="text-text/75">Tu carrito está vacío.</p>
      ) : (
        <div className="space-y-3">
          {items.map((book) => (
            <CartItem
              key={book.id}
              title={book.title}
              author={book.author}
              price={book.price}
              imageUrl={book.imageUrl}
              quantity={book.quantity}
              onIncrease={() => addToCart(book)}
              onDecrease={() => console.log("Disminuir cantidad")}
              onRemove={() => removeFromCart(book.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};