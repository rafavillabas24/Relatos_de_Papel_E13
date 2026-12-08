import { CartItem } from "./CartItem";
import { books } from "../../data/books";

export const CartModal = ({ isOpen, setIsOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed top-18 right-2 z-50 w-85 origin-top-right rounded-xl bg-surface/80 backdrop-blur-sm p-4 shadow-lg transition-all duration-300 ease-out starting:scale-95 starting:opacity-0">
      {/* <button
        type="button"
        aria-label="Cerrar carrito"
        className="absolute top-2 right-2 cursor-pointer text-text/50 hover:text-text"
        onClick={() => setIsOpen(false)}
      >
        Cerrar
      </button> */}
      <h2 className="mb-2 text-lg font-bold">Carrito</h2>
      <hr className="my-2 border-text/25" />
      {/* <p className="text-text/75">Tu carrito está vacío.</p> */}
      <div className="space-y-3">
        {[1, 2, 3].map((n) => (
          <CartItem
            key={n}
            title={books[n].title}
            author={books[n].author}
            price={books[n].price}
            imageUrl={books[n].imageUrl}
            quantity={1}
            onIncrease={() => console.log("Aumentar cantidad")}
            onDecrease={() => console.log("Disminuir cantidad")}
            onRemove={() => console.log("Eliminar del carrito")}
          />
        ))}
      </div>
    </div>
  );
};
