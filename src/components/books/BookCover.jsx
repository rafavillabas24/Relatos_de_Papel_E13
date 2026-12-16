import { useState } from "react";

export const BookCover = ({ src, alt, className = "", loading = "lazy" }) => {
  const [status, setStatus] = useState("loading");
  const [prevSrc, setPrevSrc] = useState(src);

  // Reiniciar el estado durante el render cuando cambia la imagen
  if (src !== prevSrc) {
    setPrevSrc(src);
    setStatus("loading");
  }

  return (
    <div className={`book-cover ${className}`}>
      {status === "loading" && (
        <div role="status" className="book-cover__loader">
          <div className="spinner spinner--neutral" />
        </div>
      )}

      {status === "error" ? (
        <div className="book-cover__fallback">
          <span className="book-cover__fallback-icon">📖</span>
          <span className="book-cover__fallback-text">
            Portada no disponible
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`book-cover__img ${
            status === "loaded" ? "book-cover__img--loaded" : ""
          }`}
        />
      )}
    </div>
  );
};
