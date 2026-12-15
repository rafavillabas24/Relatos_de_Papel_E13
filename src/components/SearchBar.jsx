export const SearchBar = ({ onSearch, defaultValue = "" }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("query").trim();
    onSearch(query);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative w-full max-w-md"
    >
      <i
        className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text/50"
        aria-hidden="true"
      ></i>
      <input
        key={defaultValue}
        type="search"
        name="query"
        defaultValue={defaultValue}
        placeholder="Buscar por título"
        aria-label="Buscar"
        className="w-full rounded-lg bg-surface py-2 pl-10 pr-4 text-text placeholder:text-text/50 focus:outline-none focus:ring-primary focus:ring-1"
      />
    </form>
  );
};
