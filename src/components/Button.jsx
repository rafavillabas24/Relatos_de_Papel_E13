// Cada variante corresponde a una clase .btn--* definida en App.css
const variants = {
  primary: "btn--primary",
  secondary: "btn--secondary",
  outline: "btn--outline",
  text: "btn--text",
  icon: "btn--icon",
  iconSm: "btn--icon-sm",
};

export const Button = ({
  text,
  children,
  variant = "primary",
  onClick,
  className = "",
  ...props
}) => {
  return (
    <button
      type="button"
      className={`btn ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
      {text ? <span className="btn__label">{text}</span> : null}
    </button>
  );
};
