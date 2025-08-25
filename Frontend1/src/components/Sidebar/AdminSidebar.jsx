import React from 'react';
import { NavLink } from 'react-router-dom';

function AdminSidebar() {
  return (
    // <div className="min-h-screen w-64 bg-gray-800 text-white flex flex-col">
    //   <div className="p-6">
    //     <h2 className="text-2xl font-bold text-indigo-300">MyApp admin</h2>
    //   </div>
    //   <nav className="flex-grow">
    //     <ul className="space-y-2 p-4">
    //       <li>
    //         <NavLink
    //           to="/adminHome/dashboard"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Overview
    //         </NavLink>
    //       </li>
    //       <li>
    //         <NavLink
    //           to="/adminHome/analytics"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Analytics
    //         </NavLink>
    //         <ul className="ml-4 space-y-1">
    //           <li>
    //             <NavLink
    //               to="/adminHome/analytics/cart"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
    //             >
    //               Cart Analytics
    //             </NavLink>
    //           </li>
    //           <li>
    //             <NavLink
    //               to="/adminHome/analytics/users"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
    //             >
    //               User Analytics
    //             </NavLink>
    //           </li>
    //         </ul>
    //       </li>
    //       <li>
    //         <NavLink
    //           to="/adminHome/slots"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Slots
    //         </NavLink>
    //       </li>
    //       <li>
    //         <NavLink
    //           to="/adminHome/catalog"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Catalog
    //         </NavLink>
    //         <ul className="ml-4 space-y-1">
    //           <li>
    //             <NavLink
    //               to="/adminHome/catalog/products"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
                  
    //             >
    //               Products
    //             </NavLink>
    //           </li>
    //           <li>
    //             <NavLink
    //               to="/adminHome/catalog/categories"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
    //             >
    //               Categories
    //             </NavLink>
    //           </li>
    //           <li>
    //             <NavLink
    //               to="/adminHome/catalog/trending-categories"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
    //             >
    //               Trending Categories
    //             </NavLink>
    //           </li>
    //           <li>
    //             <NavLink
    //               to="/adminHome/catalog/tags"
    //               className={({ isActive }) =>
    //                 `block py-1 px-4 text-sm font-medium transition ${
    //                   isActive ? 'text-indigo-300' : 'text-gray-400 hover:text-gray-200'
    //                 }`
    //               }
    //             >
    //               Tags
    //             </NavLink>
    //           </li>
    //         </ul>
    //       </li>
    //       <li>
    //         <NavLink
    //           to="/adminHome/orders"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Orders
    //         </NavLink>
    //       </li>
    //       <li>
    //         <NavLink
    //           to="/adminHome/users"
    //           className={({ isActive }) =>
    //             `block py-2 px-4 rounded-md text-sm font-medium transition ${
    //               isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    //             }`
    //           }
    //         >
    //           Users
    //         </NavLink>
    //       </li>
    //     </ul>
    //   </nav>
    //   <div className="p-4">
    //     <NavLink
    //       to="/logout"
    //       className="block py-2 px-4 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition"
    //     >
    //       Logout
    //     </NavLink>
    //   </div>
    // </div>
     <div className="min-h-screen w-64 bg-white text-black border-r border-gray-200 flex flex-col shadow-md">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-indigo-600">MyApp Admin</h2>
      </div>

      {/* Nav Links */}
      <nav className="flex-grow">
        <ul className="space-y-2 p-4">
          <li>
            <NavLink
              to="/adminHome/dashboard"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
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
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
                    }`
                  }
                >
                  User Analytics
                </NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink
              to="/adminHome/slots"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
                }`
              }
            >
              Slots
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/adminHome/catalog"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
                    }`
                  }
                >
                  Tags
                </NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink
              to="/adminHome/orders"
              className={({ isActive }) =>
                `block py-2 px-4 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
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
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-indigo-500'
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
      <div className="p-4 border-t border-gray-200">
        <NavLink
          to="/logout"
          className="block py-2 px-4 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-red-600 transition"
        >
          Logout
        </NavLink>
      </div>
    </div>
  );
}

export default AdminSidebar;