import "./App.css";
// import { useState } from "react";
import { AppRouter } from "./routes/AppRouter";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CartModal } from "./components/cart/CartModal";
import {CartProvider} from "./context/CartContext";

function App() {
  // const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="bg-background text-text min-h-screen flex flex-col">
        <Navbar
          title="Relatos de Papel"
          // setIsOpen={setIsCartOpen}
          // isOpen={isCartOpen}
        />
        <CartModal/>
        <main className="grow">
          <AppRouter />
        </main>
        <Footer />
      </div>
    </CartProvider>
    
  );
}

export default App;
