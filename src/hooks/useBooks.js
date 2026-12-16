import { useState, useEffect } from "react";
import { books as mockBooks } from "../data/books";

// Retraso (ms) antes de cargar los datos de respaldo cuando falla la API (simula la latencia de la red)
const API_TIMEOUT = 0;

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");

      try {
        // Simular petición HTTP que siempre falla
        //TODO: Meter la URL real de la API en .env
        const response = await fetch("https://api.relatos-de-papel-fake.com/books"); 

        if (!response.ok) {
          throw new Error("Error al cargar los libros del servidor");
        }

        const data = await response.json();
        setBooks(data);
        setLoading(false);
      } 
      catch (err) {
        // console.log("Error en petición HTTP:", err.message);
        // console.log("Cargando datos de respaldo de libros");

        // Cargar datos de respaldo con un pequeño delay para simular carga
        setTimeout(() => {
          if (mockBooks.length > 0) {
            setBooks(mockBooks);
            setError("Datos cargados desde caché local");
          } else {
            setError("No se han encontrado libros");
          }
          setLoading(false);
        }, API_TIMEOUT);
      }
    };

    fetchBooks();
  }, []); // Se ejecuta una sola vez al montar el componente

  return {
    books,
    loading,
    error,
  };
}
