export const AlertMessage = ({ title, children }) => {
  return (
    <div role="alert" className="alert alert--strong alert--animated">
      <i
        className="fa-solid fa-circle-exclamation alert__icon"
        aria-hidden="true"
      ></i>
      <div>
        <p className="alert__title">{title}</p>
        <p className="alert__text">{children}</p>
      </div>
    </div>
  );
};
