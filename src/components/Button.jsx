const variants = {
  primary: "bg-primary text-white hover:bg-primary-hover px-4 py-2 rounded-lg",
  icon: "size-10 rounded-full text-text hover:bg-primary/10",
  iconSm:
    "size-7 text-sm rounded-full text-text hover:bg-primary/10 disabled:opacity-40",
};

export const Button = ({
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
    </button>
  );
};
