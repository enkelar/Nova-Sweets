import "./productGrid.css";

export default function ProductGrid({
  products,
  emptyMessage = "No desserts match your search.",
}) {
  const getCategoryName = (product) =>
    product.category?.name ?? product.category ?? "";

  return (
    <section className="product-grid-section">
      <div className="product-grid-container">
        {products.length === 0 ? (
          <p className="no-results">{emptyMessage}</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <article key={product._id} className="product-item">
                <div className="product-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-category-badge">
                    {getCategoryName(product)}
                  </div>
                </div>
                <div className="product-details">
                  <div className="product-header">
                    <h3 className="product-name">{product.name}</h3>
                    <span className="product-price">
                      €
                      {product.price?.toFixed
                        ? product.price.toFixed(2)
                        : product.price}
                    </span>
                  </div>
                  <p className="product-description">{product.description}</p>
                  <button className="add-button">Add to order</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
