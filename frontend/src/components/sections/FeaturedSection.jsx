import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./featuredSection.css";

export default function FeaturedSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/products/featured");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load featured products.");
        }

        setProducts(data.slice(0, 3));
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load featured products.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const getProductCategory = (product) =>
    product.category?.name ?? product.category ?? "";

  return (
    <section className="featured-section">
      <div className="featured-header">
        <div>
          <span className="featured-badge">A few favourites</span>
          <h2 className="featured-title">Today's bake.</h2>
        </div>
        <Link to="/menu" className="featured-link">
          See full menu →
        </Link>
      </div>
      <div className="featured-grid">
        {loading ? (
          <p className="no-results">Loading featured desserts…</p>
        ) : error ? (
          <p className="no-results">{error}</p>
        ) : products.length === 0 ? (
          <p className="no-results">No featured products available yet.</p>
        ) : (
          products.map((product) => (
            <article key={product._id} className="product-card">
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="product-img"
                />
                <div className="product-category">
                  {getProductCategory(product)}
                </div>
              </div>
              <div className="product-info">
                <div className="product-header">
                  <h3 className="product-name">{product.name}</h3>
                  <span className="product-price">€{product.price}</span>
                </div>
                <p className="product-description">{product.description}</p>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
