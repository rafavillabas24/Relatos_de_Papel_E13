import { useState } from "react";

// Custom hook para manejar formularios controlados:
// guarda los valores, los actualiza con onChange y permite resetearlos.
export const useForm = (initialValues = {}) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, reset };
};
