import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../assets/styles.css";

function Navbar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <span className="logo-icon">P</span>
        <span className="logo-text">ParkEase</span>
      </div>

      {/* NAV LINKS */}
      <div className="nav-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Contact
        </NavLink>

      </div>

      {/* RIGHT SIDE BUTTONS */}
      <div className="nav-buttons">

        {/* USER LOGGED IN */}
        {user ? (
          <>

            {/* ADMIN DASHBOARD */}
            {user.role === "admin" ? (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  isActive ? "login-btn active" : "login-btn"
                }
              >
                Dashboard
              </NavLink>
            ) : (
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? "login-btn active" : "login-btn"
                }
              >
                Dashboard
              </NavLink>
            )}

            {/* LOGOUT */}
            <button className="signup-btn" onClick={handleLogout}>
              Logout
            </button>

          </>
        ) : (
          <>
            {/* LOGIN */}
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "login-btn active" : "login-btn"
              }
            >
              Login
            </NavLink>

            {/* REGISTER */}
            <NavLink
              to="/register"
              className={({ isActive }) =>
                isActive ? "signup-btn active" : "signup-btn"
              }
            >
              Sign Up
            </NavLink>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;