function SearchBar({ city, setCity, onSearch, onKeyDown, loading }) {
  return (
    <div className="search-container">
      <div className={`search-bar ${loading ? "search-bar--loading" : ""}`}>
        {/* Icône loupe */}
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>

        <input
          type="text"
          className="search-input"
          placeholder="Paris, Tokyo, Casablanca..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={loading}
          aria-label="Nom de la ville"
          autoComplete="off"
        />

        <button
          className="search-button"
          onClick={onSearch}
          disabled={loading}
          aria-label="Rechercher"
        >
          {loading ? (
            <span className="btn-spinner" />
          ) : (
            <>
              <span>Rechercher</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </>
          )}
        </button>
      </div>

      {/* Suggestions visuelles */}
      <div className="search-hints">
        {["Paris", "Tokyo", "New York", "Casablanca"].map((hint) => (
          <button
            key={hint}
            className="hint-chip"
            onClick={() => { setCity(hint); }}
            tabIndex={-1}
          >
            {hint}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
