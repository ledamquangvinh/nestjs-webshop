import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setIsLoggedIn(true);
      setRole(payload.role);
    } catch {
      setIsLoggedIn(false);
      setRole(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setRole(null);
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "22px",
          fontWeight: "bold",
          color: "#2c7a7b",
          letterSpacing: "1px",
        }}
      >
        <img
          src="/logo.jpg"
          alt="Webshop Logo"
          style={{
            height: "32px",
            width: "32px",
            objectFit: "contain",
          }}
        />
        Webshop
      </Link>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>

        {role === "OWNER" && (
          <>
            <Link to="/users" style={{ textDecoration: "none", color: "#333" }}>
              Users
            </Link>

            <Link
              to="/products/manage"
              style={{ textDecoration: "none", color: "#333" }}
            >
              Manage Products
            </Link>
          </>
        )}
      </div>

      <div>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#e53e3e",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "8px 18px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#2c7a7b",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;