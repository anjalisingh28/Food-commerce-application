import React from 'react';
import { NavLink } from 'react-router-dom';

function AdminSidebar() {
  return (
    <div className="min-h-screen w-64 bg-gray-200 text-black border-r border-gray-300 flex flex-col shadow-md pt-16">
      
      {/* Header */}
      {/* <div className="p-6 border-b border-gray-300">
        <h2 className="text-2xl font-bold text-red-500">Admin </h2>
      </div> */}

      {/* Nav Links */}
      <nav className="flex-grow">
        <ul className="space-y-2 p-4">
          
          <li>
            <NavLink
              to="/adminHome/dashboard"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Overview
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/adminHome/analytics"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Analytics
            </NavLink>

            <ul className="ml-4 space-y-1">
              <li>
                <NavLink
                  to="/adminHome/analytics/cart"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Cart Analytics
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/adminHome/analytics/users"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  User Analytics
                </NavLink>
              </li>
            </ul>
          </li>

          {/* Slots */}
          <li>
            <NavLink
              to="/adminHome/slots"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Slots
            </NavLink>
          </li>

          {/* Catalog */}
          <li>
            <NavLink
              to="/adminHome/catalog"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Catalog
            </NavLink>

            <ul className="ml-4 space-y-1">
              <li>
                <NavLink
                  to="/adminHome/catalog/products"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/adminHome/catalog/categories"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Categories
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/adminHome/catalog/trending-categories"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Trending Categories
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/adminHome/catalog/tags"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Tags
                </NavLink>
              </li>
            </ul>
          </li>

          {/* Orders */}
          <li>
            <NavLink
              to="/adminHome/orders"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Orders
            </NavLink>
          </li>

          {/* Users */}
          <li>
            <NavLink
              to="/adminHome/users"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-red-200 text-red-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-300 hover:text-red-600"
                }`
              }
            >
              Users
            </NavLink>

            <ul className="ml-4 space-y-1">
              <li>
                <NavLink
                  to="/adminHome/users/registered"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  Registered Users
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/adminHome/users/comments"
                  className={({ isActive }) =>
                    `block py-1 px-4 text-sm transition ${
                      isActive
                        ? "text-red-600 font-semibold"
                        : "text-gray-600 hover:text-red-500"
                    }`
                  }
                >
                  User Comments
                </NavLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      {/* Footer Logout */}
      <div className="p-4 border-t border-gray-300">
        <NavLink
          to="/logout"
          className="block py-2 px-4 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-300 hover:text-red-600 transition"
        >
          Logout
        </NavLink>
      </div>
    </div>
  );
}

export default AdminSidebar;
