import React, { useEffect, useState } from "react";
import Nav from "./components/Nav";
import ProductGrid from "./components/ProductGrid";

export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("/src/data/products.json")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  const filtered = products.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  return (
    <div className="app-root">
      <Nav
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <main className="container">
        <ProductGrid products={filtered} />
      </main>
    </div>
  );
}
