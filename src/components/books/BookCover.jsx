import { useEffect, useState } from "react";

export const BookCover = ({ src, alt, className = "", loading = "lazy" }) => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
  }, [src]);

  return (
    <div
      className={`relative aspect-2/3 overflow-hidden rounded-lg shadow-md ${className}`}
    >
      {status === "loading" && (
        <div
          role="status"
          className="absolute inset-0 flex items-center justify-center bg-gray-200"
        >
          <div className="w-8 h-8 rounded-full border-4 border-gray-300 border-t-gray-700 animate-spin" />
        </div>
      )}

      {status === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-text/40 p-3">
          <span className="text-3xl">📖</span>
          <span className="text-xs text-center">Portada no disponible</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};
