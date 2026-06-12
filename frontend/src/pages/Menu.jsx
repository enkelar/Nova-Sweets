import { useEffect, useState } from "react";
import MenuHero from "../components/sections/MenuHero";
import MenuFilterBar from "../components/sections/MenuFilterBar";
import ProductGrid from "../components/sections/ProductGrid";

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenuData = async () => {
      setLoading(true);
      setError("");

      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/categories"),
        ]);

        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();

        if (!productsRes.ok) {
          throw new Error(productsData.message || "Failed to load products.");
        }
        if (!categoriesRes.ok) {
          throw new Error(
            categoriesData.message || "Failed to load categories.",
          );
        }

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load menu items.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  const getProductCategory = (product) =>
    product.category?.name ?? product.category ?? "";

  const filters = ["All", ...categories.map((category) => category.name)];

  const filteredProducts = products.filter((product) => {
    const categoryName = getProductCategory(product);
    const matchesFilter = filter === "All" || categoryName === filter;
    const matchesQuery = product.name
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const emptyMessage = loading
    ? "Loading products…"
    : products.length === 0
      ? "No products available yet."
      : filteredProducts.length === 0
        ? filter === "All"
          ? "No desserts match your search."
          : `No products in the ${filter} category.`
        : "";

  return (
    <>
      <MenuHero />
      <MenuFilterBar
        filters={filters}
        filter={filter}
        onFilterChange={setFilter}
        query={query}
        onQueryChange={setQuery}
      />
      {error && <p className="no-results">{error}</p>}
      <ProductGrid products={filteredProducts} emptyMessage={emptyMessage} />
    </>
  );
}
