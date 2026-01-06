import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <header className="app-header">
      <h2 className="logo">Employee Dashboard</h2>

      <nav className="header-actions">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </nav>
    </header>
  );
}
