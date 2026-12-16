export const FormField = ({ label, id, ...inputProps }) => {
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
      <input id={id} className="form-field__input" {...inputProps} />
    </div>
  );
};
