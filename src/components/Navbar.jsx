import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useState } from "react";
import { useCart, useAuth } from "../hooks";
import { UserModal } from "./profile/UserModal";
import { CartModal } from "./cart/CartModal";
import logo from "../assets/logo.jpg";

export const Navbar = () => {
  // cart
  const { isCartOpen, toggleCart, closeCart, items } = useCart();
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  // auth
  const [isUserOpen, setIsUserOpen] = useState(false);
  const { user, logout } = useAuth();

  // search
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  const handleSearch = (query) => {
    navigate(query ? `/catalogo?search=${query}` : "/");
  };

  return (
    <nav className="flex items-center justify-between bg-background px-4 py-3 sm:px-6 md:flex-nowrap lg:px-16 xl:px-32">
      <Link className="shrink-0" to="/">
        <img
          src={logo}
          alt="Relatos de Papel"
          className="h-12 w-auto mix-blend-multiply"
        />
      </Link>

      <SearchBar key={search} defaultValue={search} onSearch={handleSearch} />

      {/* user button */}
      <div className="flex items-center gap-2">
        <Button
          variant="icon"
          aria-label="Perfil"
          onClick={() => setIsUserOpen(!isUserOpen)}
          data-user-toggle
        >
          <i className="fa-solid fa-user text-md"></i>
        </Button>

        {/* cart button */}
        <div className="relative">
          <Button
            variant="icon"
            aria-label={`Carrito, ${cartItemCount} ${
              cartItemCount === 1 ? "artículo" : "artículos"
            }`}
            data-cart-toggle
            onClick={() => {
              toggleCart();
            }}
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

        {/* user modal */}
        <UserModal
          isOpen={isUserOpen}
          onClose={() => setIsUserOpen(false)}
          user={user}
          onLogout={() => {
            logout();
          }}
        />

        {/* cart modal */}
        <CartModal isOpen={isCartOpen} onClose={() => closeCart()} />
      </div>
    </nav>
  );
};
