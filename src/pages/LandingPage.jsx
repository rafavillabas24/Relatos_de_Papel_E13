import { Button } from "../components/Button";
import { BookCard } from "../components/books/BookCard";
import { books } from "../data/books";
export const LandingPage = () => {
  return (
    <div>
      <p>Landing page</p>
      <Button text="Guardar" onClick={() => {}} variant="outline" size="lg" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {books.slice(0, 12).map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </div>
  );
};
