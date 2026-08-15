function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search by name or phone number..."
        value={searchTerm}
        onChange={(event) =>
          setSearchTerm(event.target.value)
        }
      />

      {searchTerm && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearchTerm('')}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;