import { createContext, useEffect, useState, useCallback } from "react";
import { useBooks } from "../hooks/useBooks";

const CART_STORAGE_KEY = "relatos-de-papel-cart";

// Ajusta los libros del carrito al catálogo: actualiza el stock y limita la cantidad
const syncItemsWithCatalog = (items, catalogBooks) =>
    items.flatMap((item) => {
        if (!item || typeof item !== "object") return [];

        const catalogBook = catalogBooks.find(
            (book) => book.id === item.id,
        );

        if (!catalogBook || !Number.isInteger(catalogBook.stock)) {
            return [item];
        }

        const quantity = Math.min(item.quantity, catalogBook.stock);

        if (!Number.isInteger(quantity) || quantity <= 0) return [];

        return [
            {
                ...catalogBook,
                ...item,
                stock: catalogBook.stock,
                quantity,
            },
        ];
    });

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { books: catalogBooks } = useBooks();

    const [items, setItems] = useState(() => {
        try {
            const savedItems = localStorage.getItem(CART_STORAGE_KEY);

            if (savedItems === null) return [];

            const parsedItems = JSON.parse(savedItems);

            if (!Array.isArray(parsedItems)) {
            throw new Error("El contenido guardado del carrito no es una lista.");
            }

            // El catálogo todavía no ha cargado: se sincroniza más abajo
            return syncItemsWithCatalog(parsedItems, []);
        } catch (error) {
            console.error("No se pudo recuperar el carrito guardado:", error);
            return [];
        }
    });
    const [cartMessages, setCartMessages] = useState({});

    // Cuando llega el catálogo, se sincroniza el carrito guardado con él (una vez por catálogo)
    const [syncedCatalog, setSyncedCatalog] = useState(null);
    if (catalogBooks.length > 0 && syncedCatalog !== catalogBooks) {
        setSyncedCatalog(catalogBooks);
        setItems((currentItems) => syncItemsWithCatalog(currentItems, catalogBooks));
    }

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const setBookCartMessage = (bookId, message) => {
        setCartMessages((currentMessages) => ({
            ...currentMessages,
            [bookId]: message,
        }));
    };

    const clearBookCartMessage = (bookId) => {
        setCartMessages((currentMessages) => {
            const nextMessages = { ...currentMessages };
            delete nextMessages[bookId];
            return nextMessages;
        });
    };

    // quantity: unidades a añadir (por defecto 1)
    const addToCart = (book, quantity = 1) => {
        const catalogBook = catalogBooks.find((item) => item.id === book.id);
        const stock = catalogBook?.stock ?? book.stock;
        const existingItem = items.find((item) => item.id === book.id);

        // Si el libro no se puede comprar no se abre el carrito: el mensaje no se vería,
        // porque el modal solo muestra avisos de libros que ya están dentro
        if (!Number.isInteger(stock)) {
            setBookCartMessage(
                book.id,
                "Stock no disponible.",
            );
            return;
        }

        if (stock <= 0) {
            setBookCartMessage(
                book.id,
                "Sin stock disponible.",
            );
            return;
        }

        setIsCartOpen(true);

        // Lo que ya hay en el carrito más lo que se quiere añadir no puede superar el stock
        if ((existingItem?.quantity ?? 0) + quantity > stock) {
            setBookCartMessage(
                book.id,
                "No hay más stock.",
            );
            return;
        }

        clearBookCartMessage(book.id);
        setItems((currentItems) => {
            const currentItem = currentItems.find((item) => item.id === book.id);
            if (currentItem) {
                return currentItems.map((item) =>
                    item.id === book.id
                        ? { ...item, stock, quantity: item.quantity + quantity }
                        : item,
                );
            }

            return [
                ...currentItems,
                { ...(catalogBook ?? {}), ...book, stock, quantity },
            ];
        });
        return true;
    };

    const decreaseQuantity = (bookId) => {
        clearBookCartMessage(bookId);
        setItems((currentItems) =>
            currentItems.flatMap((item) => {
            if (item.id !== bookId) return [item];
            if (item.quantity <= 1) return [];

            return [{ ...item, quantity: item.quantity - 1 }];
            }),
        );
    };

    const removeFromCart = (bookId) => {
        clearBookCartMessage(bookId);
        setItems((currentItems) =>
        currentItems.filter((item) => item.id !== bookId), // filter() conserva todos los elementos que no coinciden con el bookId, eliminando así el libro del carrito
        );
    };

    // Fija la cantidad exacta de un libro (la usa el pago para ajustar al stock disponible).
    const updateQuantity = (bookId, quantity) => {
        clearBookCartMessage(bookId);
        setItems((currentItems) =>
            currentItems.flatMap((item) => {
                if (item.id !== bookId) return [item];
                if (quantity <= 0) return [];
                return [{ ...item, quantity }];
            }),
        );
    };

    // Vacía el carrito (se usa cuando el pedido queda confirmado).
    const clearCart = () => {
        setItems([]);
        setCartMessages({});
    };

    const toggleCart = () => {
        setIsCartOpen((isOpen) => !isOpen);
    };

    const openCart = () => {
        setIsCartOpen(true);
    };

    const closeCart = useCallback(() => {
        setIsCartOpen(false);
    }, []);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, decreaseQuantity, updateQuantity, clearCart, isCartOpen, toggleCart, openCart, closeCart, cartMessages }}>
        {children}
        </CartContext.Provider>
    );
};

