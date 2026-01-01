import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "200px",
          background: "#222",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h3>Admin</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <Link to="/dashboard" style={{ color: "#fff" }}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/users" style={{ color: "#fff" }}>
              Users
            </Link>
          </li>
          <li>
            <Link to="/products" style={{ color: "#fff" }}>
              Products
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
