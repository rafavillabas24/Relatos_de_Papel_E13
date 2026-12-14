import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router";

export const Navbar = ({ setIsOpen, isOpen }) => {
  return (
    <nav className="flex items-center justify-between bg-background px-4 py-3 sm:px-6 md:flex-nowrap lg:px-16 xl:px-32">
      <Link className="text-lg font-black font-serif text-text" to="/">
        Relatos de Papel
      </Link>

      <SearchBar onSearch={(query) => console.log(query)} />

      <div className="flex items-center gap-2">
        <Button variant="icon" aria-label="Perfil">
          <i className="fa-solid fa-user text-md"></i>
        </Button>

        <Button
          variant="icon"
          aria-label="Carrito"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="fa-solid fa-cart-shopping text-md"></i>
        </Button>
      </div>
    </nav>
  );
};
