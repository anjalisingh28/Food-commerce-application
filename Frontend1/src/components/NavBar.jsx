import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';

function NavBar() {
  const navigate = useNavigate();
  const [user,setUser] = useState(null);
  useEffect(()=>{
    const token = localStorage.getItem("token");
    if(token){
      const decoded = jwtDecode(token);
      setUser(decoded);
    }
  },[]);

  const logoutHandler = ()=>{
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  }

  return (
      <nav className="bg-gray-200 shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center h-16">
        
        {/* Logo */}
          <Link to="/home" className="text-2xl font-extrabold text-red-500">
            Taste Haven
          </Link>

        {/* Links */}
        <div className="flex items-center space-x-6">
          {(!user || user.role !== "Admin") && (
            <>
              <Link
                to="/home"
                className="text-gray-700 hover:text-red-500 font-medium transition"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-red-500 font-medium transition"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-red-500 font-medium transition"
              >
                Contact
              </Link>
            </>
          )}

          {user ? (
            <>
              {/* Profile photo */}
              {user.photo && (
                <img
                  src={`http://localhost:5000/uploads/${user.photo}`}
                  alt="profile"
                  className="w-9 h-9 rounded-full border-2 border-red-500 object-cover"
                />
              )}

              {/* Username */}
              <span className="text-gray-800 font-semibold">{user.name}</span>

              {/* Logout button */}
              <button
                onClick={logoutHandler}
                className="bg-red-500 text-white px-4 py-2 rounded-xl font-semibold shadow hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className="text-gray-700 hover:text-red-500 font-medium transition"
              >
                Sign Up
              </Link>
              <Link
                to="/"
                className="bg-red-500 text-white px-4 py-2 rounded-xl font-semibold shadow hover:bg-red-600 transition"
              >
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