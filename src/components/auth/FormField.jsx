export const FormField = ({ label, id, ...inputProps }) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      <input
        id={id}
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        {...inputProps}
      />
    </div>
  );
};
