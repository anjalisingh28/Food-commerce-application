import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { FaShoppingCart } from "react-icons/fa";   // CART ICON

function NavBar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      setUser(decoded);
    }
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  // fetch cart count
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      setUser(decoded);

      fetch(`http://localhost:5000/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          setUser((prev) => ({ ...prev, cartCount: data.length }));
        });
    }
  }, []);

  return (
    <nav className="bg-gray-200 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center h-16">

        {/* Logo */}
        <Link to="/home" className="text-2xl font-extrabold text-red-500">
          Taste Haven
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-6">

          {/* Hide menu for Admin */}
          {(!user || user.role !== "Admin") && (
            <>
              <Link to="/home" className="text-gray-700 hover:text-red-500 font-medium">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-red-500 font-medium">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-red-500 font-medium">Contact</Link>
            </>
          )}

          {user ? (
            <>

              {/* CART ICON — only for USER */}
              {user.role === "User" && (
                <Link to="/cart" className="relative text-gray-700 hover:text-red-500">
                  <FaShoppingCart className="text-2xl" />

                  {user.cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {user.cartCount}
                    </span>
                  )}
                </Link>
              )}

              {/* PROFILE DROPDOWN */}
              <div className="relative">
                <img
                  src={`http://localhost:5000/uploads/${user.photo}`}
                  alt="profile"
                  className="w-10 h-10 rounded-full border-2 border-red-500 cursor-pointer"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                />

                {/* Dropdown Content */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 z-50">
                    <p className="px-4 py-2 text-gray-700 font-semibold">{user.name}</p>

                    <button
                      onClick={logoutHandler}
                      className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>

            </>
          ) : (
            <>
              <Link to="/signup" className="text-gray-700 hover:text-red-500 font-medium">
                Sign Up
              </Link>
              <Link to="/" className="bg-red-500 text-white px-4 py-2 rounded-xl shadow hover:bg-red-600">
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
