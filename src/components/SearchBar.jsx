export const SearchBar = ({ onSearch, defaultValue = "" }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("query").trim();
    onSearch(query);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="search">
      <i
        className="fa-solid fa-magnifying-glass search__icon"
        aria-hidden="true"
      ></i>
      <input
        key={defaultValue}
        type="search"
        name="query"
        defaultValue={defaultValue}
        placeholder="Buscar por título"
        aria-label="Buscar"
        className="search__input"
      />
    </form>
  );
};
