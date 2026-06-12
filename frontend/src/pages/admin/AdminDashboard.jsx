import { Link } from "react-router-dom";
import "./admin.css";

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <div className="admin-card-grid">
        <div className="admin-card">
          <h2>Welcome back, Admin</h2>
          <p>
            This dashboard gives you quick access to your Nova Sweets product
            management tools.
          </p>
          <Link to="/admin/products" className="button primary">
            View Products List
          </Link>
        </div>

        <div className="admin-card admin-card-secondary">
          <h3>Quick overview</h3>
          <ul className="admin-summary-list">
            <li>View and edit product listings</li>
            <li>Add new menu items</li>
            <li>Keep the menu fresh for customers</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
