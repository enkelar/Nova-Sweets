import "./menuFilterBar.css";

export default function MenuFilterBar({ filters, filter, onFilterChange, query, onQueryChange }) {
  return (
    <section className="filter-bar">
      <div className="filter-bar-container">
        <div className="filter-buttons">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => onFilterChange(f)}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>
        <label className="search-container">
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search desserts…"
            className="search-input"
          />
        </label>
      </div>
    </section>
  );
}