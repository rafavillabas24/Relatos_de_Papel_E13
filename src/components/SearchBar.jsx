export const SearchBar = ({ onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("query").trim();
    onSearch?.(query);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="search">
      <i
        className="fa-solid fa-magnifying-glass search__icon"
        aria-hidden="true"
      ></i>
      <input
        type="search"
        name="query"
        placeholder="Buscar por título, autor, género o palabra clave"
        aria-label="Buscar"
        className="search__input"
      />
    </form>
  );
};
