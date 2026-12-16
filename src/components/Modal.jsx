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
      className={`modal ${className}`}
    >
      <div className="modal__header">
        <h2 className="modal__title">{title}</h2>
        <Button
          variant="icon"
          aria-label={`Cerrar ${title.toLowerCase()}`}
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </Button>
      </div>

      <hr className="modal__divider" />

      {children}
    </div>
  );
};
