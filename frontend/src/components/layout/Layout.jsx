import { Outlet } from "react-router-dom";
import SiteHeader from "./Header.jsx";
import SiteFooter from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <SiteHeader />
      <main style={{ flex: 1 }}>{children ?? <Outlet />}</main>
      <SiteFooter />
    </div>
  );
}
