import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link, useNavigate } from "react-router";
import logo from "../assets/logo.jpg";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { LoginButton } from "./auth/LoginButton";
import { ProfileButton } from "./profile/ProfileButton";

export const Navbar = () => {
  const { toggleCart, items } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // search
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";

  const handleSearch = (query) => {
    navigate(query ? `/catalogo?search=${query}` : "/");
  };

  return (
    <nav className="navbar">
      <Link className="navbar__brand" to="/">
        <img src={logo} alt="Relatos de Papel" className="navbar__logo" />
      </Link>

      <SearchBar
        onSearch={(query) =>
          navigate(
            //encodeURIComponent: Prepara la URL para la búsqueda, codificando caracteres especiales
            query ? `/catalog?title=${encodeURIComponent(query)}` : "/catalog",
          )
        }
      />

      <div className="navbar__actions">
        {isAuthenticated ? <ProfileButton user={user} /> : <LoginButton />}

        <div className="navbar__cart">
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
            <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
          </Button>
          {cartItemCount > 0 && (
            <span className="navbar__badge" aria-hidden="true">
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
