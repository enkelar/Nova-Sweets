import { Outlet } from "react-router-dom";
import Layout from "../../components/layout/Layout.jsx";
import "./admin.css";

export default function AdminLayout() {
  return (
    <Layout>
      <div className="admin-shell">
        <Outlet />
      </div>
    </Layout>
  );
}
