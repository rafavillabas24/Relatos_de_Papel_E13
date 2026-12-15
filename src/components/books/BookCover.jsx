import { useState } from "react";

export const BookCover = ({ src, alt, className = "" }) => {
  const [status, setStatus] = useState("loading");

  return (
    <div
      className={`relative aspect-2/3 bg- overflow-hidden rounded-lg shadow-md bg-gray-200 ${className}`}
    >
      {status === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3">
          <span className="text-3xl">📖</span>
          <span className="text-xs text-center">Portada no disponible</span>
        </div>
      ) : (
        <img
          key={src}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};
