import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "16px",
          backgroundColor: "#1976d2",
          color: "white",
        }}
      >
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/login" style={{ color: "white" }}>Login</Link>
        <Link to="/add" style={{ color: "white" }}>Add Page</Link>
      </nav>

      <div style={{ padding: "24px" }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
