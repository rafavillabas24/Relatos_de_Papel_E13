import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router";
import logo from "../assets/logo.jpg";
import { useCart } from "../hooks/useCart";

export const Navbar = ({ setIsOpen, isOpen }) => {
  const { toggleCart } = useCart();

  return (
    <nav className="flex items-center justify-between bg-background px-6 py-3">
      <Link className="shrink-0" to="/">
        <img
          src={logo}
          alt="Relatos de Papel"
          className="h-12 w-auto mix-blend-multiply"
        />
      </Link>

      <SearchBar onSearch={(query) => console.log(query)} />

      <div className="flex items-center gap-2">
        <Button variant="icon" aria-label="Perfil">
          <i className="fa-solid fa-user text-md"></i>
        </Button>

        <Button
          variant="icon"
          aria-label="Carrito"
          data-cart-toggle
          onClick={toggleCart}
        >
          <i className="fa-solid fa-cart-shopping text-md"></i>
        </Button>
      </div>
    </nav>
  );
};
