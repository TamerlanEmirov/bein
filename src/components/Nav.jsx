import React from "react";

export default function Nav({
  query,
  setQuery,
  category,
  setCategory,
  categories,
}) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <h1 className="brand">bein.intern</h1>

        <div className="controls">
          <input
            aria-label="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="search"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
