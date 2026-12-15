const variants = {
  primary: "bg-primary text-white hover:bg-primary-hover px-4 py-2 rounded-lg",
  icon: "size-10 rounded-full text-text hover:bg-primary/10",
  iconSm:
    "size-7 text-sm rounded-full text-text hover:bg-primary/10 disabled:opacity-40",
  secondary:
    "bg-secondary text-text hover:bg-secondary-hover px-4 py-2 rounded-lg",
  outline:
    "border border-text/20 text-text hover:bg-text/5 px-4 py-2 rounded-lg",
  text: "text-text hover:text-text-hover px-4 py-2 rounded-lg",
};

export const Button = ({
  text,
  children,
  variant = "primary",
  onClick,
  ...props
}) => {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 ${variants[variant]}`}
      onClick={onClick}
      {...props}
    >
      {children}
      {text ? <span className="font-medium">{text}</span> : null}
    </button>
  );
};
