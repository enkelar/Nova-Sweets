import { useEffect, useState } from "react";
import "./admin.css";

const initialForm = {
  name: "",
  price: "",
  category: "",
  description: "",
  image: "",
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("nova-auth-token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/products", { headers });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Could not load products.");
      } else {
        setProducts(data);
      }
    } catch (fetchError) {
      setError(fetchError.message || "Could not load products.");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Could not load categories.");
      } else {
        setCategories(data);
      }
    } catch (fetchError) {
      setError(fetchError.message || "Could not load categories.");
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const body = { ...form, price: Number(form.price) };
    const url = editingId
      ? `/api/admin/products/${editingId}`
      : "/api/admin/products";
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Unable to save product.");
        return;
      }
      await fetchProducts();
      resetForm();
    } catch (fetchError) {
      setError(fetchError.message || "Unable to save product.");
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      category: product.category?._id || product.category || "",
      description: product.description,
      image: product.image,
    });
    setEditingId(product._id);
    setShowForm(true);
    setError("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
        headers,
      });
      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "Unable to delete product.");
        return;
      }
      setProducts((prev) => prev.filter((product) => product._id !== id));
    } catch (fetchError) {
      setError(fetchError.message || "Unable to delete product.");
    }
  };

  const getCategoryLabel = (category) => category?.name ?? category ?? "";

  return (
    <div className="admin-page">
      <div className="admin-panel-header">
        <div>
          <h2>Products</h2>
          <p>Manage your menu items for Nova Sweets.</p>
        </div>
        <button
          type="button"
          className="button primary"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? "Hide form" : editingId ? "Edit product" : "Add Product"}
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {showForm && (
        <div className="admin-panel admin-form-panel">
          <h3>{editingId ? "Update product" : "Add new product"}</h3>
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Price
              <input
                name="price"
                type="number"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                disabled={categories.length === 0}
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            {categories.length === 0 && (
              <p className="admin-note">
                No categories available yet. Add categories in the database
                first.
              </p>
            )}
            <label>
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Image URL
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                required
              />
            </label>

            <div className="admin-form-actions">
              <button
                className="button primary"
                type="submit"
                disabled={categories.length === 0}
              >
                {editingId ? "Save changes" : "Create product"}
              </button>
              <button
                className="button secondary"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-panel admin-table-panel">
        <h3>Product list</h3>
        {loading ? (
          <p>Loading products…</p>
        ) : (
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>{product._id.slice(-6)}</td>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{getCategoryLabel(product.category)}</td>
                    <td className="admin-actions-cell">
                      <button
                        className="button secondary small"
                        type="button"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        className="button danger small"
                        type="button"
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
