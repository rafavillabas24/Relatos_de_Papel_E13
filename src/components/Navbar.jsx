import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart";

export const Navbar = () => {
  const { toggleCart, items } = useCart();

  const cartItemCount = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <nav className="flex items-center justify-between bg-background px-6 py-3">
      <Link className="text-lg font-black font-serif text-text" to="/">
        Relatos de Papel
      </Link>

      <SearchBar onSearch={(query) => console.log(query)} />
      <div className="flex items-center gap-4">
        <Link to="/">Landing</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="icon" aria-label="Perfil">
          <i className="fa-solid fa-user text-md"></i>
        </Button>

        <div className="relative">
          <Button
            variant="icon"
            aria-label={`Carrito, ${cartItemCount} ${
              cartItemCount === 1 ? "artículo" : "artículos"
            }`}
            data-cart-toggle
            onClick={toggleCart}
          >
            <i
              className="fa-solid fa-cart-shopping text-md"
              aria-hidden="true"
            ></i>
          </Button>
          {cartItemCount > 0 && (
            <span
              className="pointer-events-none absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-primary px-1 text-xs font-bold leading-none text-white"
              aria-hidden="true"
            >
              {cartItemCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};
