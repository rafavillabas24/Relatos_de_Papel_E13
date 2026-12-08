import fs from "node:fs";
import path from "node:path";

const TOTAL_BOOKS = 500;
const PAGE_SIZE = 100;

const booksMap = new Map();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchBooks(page) {
  const params = new URLSearchParams({
    q: "language:spa",
    fields:
      "key,title,author_name,first_sentence,subject,isbn,publisher,cover_i",
    limit: PAGE_SIZE.toString(),
    page: page.toString(),
    lang: "es",
  });

  const response = await fetch(
    `https://openlibrary.org/search.json?${params}`,
    {
      headers: {
        "User-Agent": "RelatosDePapel/1.0 (student project)",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Open Library error: ${response.status}`);
  }

  return response.json();
}

function mapBook(book, id) {
  const isbn =
    book.isbn?.find((value) => value.length === 13) || book.isbn?.[0] || null;

  const description = Array.isArray(book.first_sentence)
    ? book.first_sentence[0]
    : book.first_sentence;

  const genre = book.subject?.[0] || "Literatura";

  return {
    id,
    title: book.title,
    author: book.author_name?.join(", ") || "Autor desconocido",
    description:
      description ||
      `Descubre ${book.title}, una obra de ${book.author_name?.[0] || "autor desconocido"}.`,
    genre,
    price: Number((9.99 + Math.random() * 20).toFixed(2)),
    imageUrl: book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
      : "",
    isbn,
    publisher: book.publisher?.[0] || "Editorial desconocida",
    stock: Math.floor(Math.random() * 30) + 1,
  };
}

async function generateBooks() {
  console.log("Generando catálogo de libros...");

  for (let page = 1; booksMap.size < TOTAL_BOOKS; page++) {
    try {
      const data = await fetchBooks(page);

      if (!data.docs?.length) break;

      for (const book of data.docs) {
        if (booksMap.size >= TOTAL_BOOKS) break;

        const uniqueKey = book.isbn?.[0] || book.key;

        if (!uniqueKey || booksMap.has(uniqueKey)) continue;
        if (!book.title || !book.author_name?.length) continue;

        booksMap.set(uniqueKey, mapBook(book, booksMap.size + 1));
      }

      console.log(`Página ${page}: ${booksMap.size}/${TOTAL_BOOKS}`);

      await delay(1100);
    } catch (error) {
      console.error(error.message);
      break;
    }
  }

  const books = Array.from(booksMap.values());

  if (books.length === 0) {
    throw new Error("No se han podido recuperar libros.");
  }

  fs.mkdirSync("src/data", { recursive: true });

  const content = `export const books = ${JSON.stringify(books, null, 2)};\n`;

  fs.writeFileSync(path.resolve("src/data/books.js"), content, "utf8");

  console.log(`Catálogo generado: ${books.length} libros.`);
}

generateBooks().catch(console.error);
