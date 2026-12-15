import { createContext, useState, useCallback } from "react";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
        
    const [items, setItems] = useState([]);

    const addToCart = (book) => {
        setItems((currentItems) => {
        const existingItem = currentItems.find((item) => item.id === book.id);

        if (existingItem) {
            return currentItems.map((item) =>
            item.id === book.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            );
        }

        return [...currentItems, { ...book, quantity: 1 }]; // si el libro no existía inicialmente, lo agregamos con cantidad 1
        })
        setIsCartOpen(true);
    };

    const decreaseQuantity = (bookId) => {
        setItems((currentItems) =>
            currentItems.flatMap((item) => {
            if (item.id !== bookId) return [item];
            if (item.quantity <= 1) return [];

            return [{ ...item, quantity: item.quantity - 1 }];
            }),
        );
    };

    const removeFromCart = (bookId) => {
        setItems((currentItems) =>
        currentItems.filter((item) => item.id !== bookId), // filter() conserva todos los elementos que no coinciden con el bookId, eliminando así el libro del carrito
        );
    };

    const toggleCart = () => {
        setIsCartOpen((isOpen) => !isOpen);
    };

    const closeCart = useCallback(() => {
        setIsCartOpen(false);
    }, []);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, decreaseQuantity, isCartOpen, toggleCart, closeCart }}>
        {children}
        </CartContext.Provider>
    );
};

