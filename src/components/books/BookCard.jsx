import { Link } from "react-router";
import { BookCover } from "./BookCover";
export const BookCard = ({ id, title, author, price, imageUrl }) => {
  return (
    <Link
      to={`/books/${id}`}
      className="group flex w-full flex-col rounded-lg p-4"
    >
      <BookCover
        src={imageUrl}
        alt={`Portada de ${title}`}
        className="w-full transition group-hover:scale-105 group-hover:brightness-90"
      />
      <h3 className="mt-3 line-clamp-1 text-lg font-bold text-text">{title}</h3>
      <p className="text-sm text-text/75">{author}</p>
      <p className="mt-1 text-md font-medium text-text">€{price}</p>
    </Link>
  );
};
