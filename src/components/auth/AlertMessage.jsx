export const AlertMessage = ({ title, children }) => {
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-lg border border-accent bg-accent/10 px-4 py-3 text-text starting:opacity-0 transition-opacity duration-300"
    >
      <i
        className="fa-solid fa-circle-exclamation mt-0.5 text-accent"
        aria-hidden="true"
      ></i>
      <div>
        <p className="font-bold text-accent">{title}</p>
        <p className="text-sm">{children}</p>
      </div>
    </div>
  );
};
