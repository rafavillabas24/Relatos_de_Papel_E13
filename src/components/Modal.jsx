import { useEffect, useRef } from "react";
import { Button } from "./Button";

export const Modal = ({
  isOpen,
  onClose,
  title,
  ignoreSelector,
  className = "",
  children,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (ref.current?.contains(target)) return;
      if (ignoreSelector && target.closest(ignoreSelector)) return;
      onClose();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen, onClose, ignoreSelector]);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={title}
      className={`fixed top-18 right-2 z-50 flex max-h-[calc(100vh-5rem)] flex-col overflow-hidden rounded-xl bg-surface/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out starting:scale-95 starting:opacity-0 ${className}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">{title}</h2>
        <Button
          variant="icon"
          aria-label={`Cerrar ${title.toLowerCase()}`}
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </Button>
      </div>

      <hr className="my-2 border-text/25" />

      {children}
    </div>
  );
};
