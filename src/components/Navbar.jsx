import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.log(error.message);
    }
  };

  const navStyle = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold"
      : "text-slate-300 hover:text-white transition";

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="container-custom flex items-center justify-between py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-white"
        >
          Event<span className="text-blue-500">ly</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navStyle}>
            Home
          </NavLink>

          {user && (
            <>
              <NavLink to="/create" className={navStyle}>
                Create Event
              </NavLink>

              <NavLink to="/profile" className={navStyle}>
                Profile
              </NavLink>
            </>
          )}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>

              <Link to="/signup" className="btn-primary">
                Signup
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm text-slate-400">
                {user.displayName || user.email}
              </span>

              <button
                onClick={handleLogout}
                className="btn-primary bg-red-600 hover:bg-red-700"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 px-4 py-4 space-y-4 bg-slate-900">
          <NavLink to="/" className={navStyle}>
            Home
          </NavLink>

          {user && (
            <>
              <NavLink to="/create" className={navStyle}>
                Create Event
              </NavLink>

              <NavLink to="/profile" className={navStyle}>
                Profile
              </NavLink>
            </>
          )}

          {!user ? (
            <>
              <Link to="/login" className="block btn-secondary text-center">
                Login
              </Link>

              <Link to="/signup" className="block btn-primary text-center">
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full btn-primary bg-red-600 hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}