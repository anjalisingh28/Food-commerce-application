import React from 'react';
import NavBar from './NavBar';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';
import AdminSidebar from './Sidebar/AdminSidebar';

function AdminHome() {
  // console.log("adminhome loaded");

  return (
        // <div>Admin Dashboards works</div>

        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
              <p className="text-2xl font-bold text-gray-900">2,145</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-700">Revenue</h3>
              <p className="text-2xl font-bold text-gray-900">$12,340</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
              <h3 className="text-lg font-semibold text-gray-700">Active Orders</h3>
              <p className="text-2xl font-bold text-gray-900">89</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
              <h3 className="text-lg font-semibold text-gray-700">Pending Issues</h3>
              <p className="text-2xl font-bold text-gray-900">15</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">System Overview</h2>
            <ul className="space-y-2">
              <li className="text-gray-600">System backup completed at 04:30 PM</li>
              <li className="text-gray-600">New user registered: Alex Brown at 03:15 PM</li>
              <li className="text-gray-600">Order #1234 processed at 02:50 PM</li>
            </ul>
            <a
              href="/admin/reports"
              className="inline-block mt-4 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              View Reports
            </a>
          </div>
        </div>

      
  );
}

export default AdminHome;