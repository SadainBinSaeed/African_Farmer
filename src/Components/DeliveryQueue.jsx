import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { Link } from "react-router-dom";

const DeliveryQueue = () => {
  const [activeTab, setActiveTab] = useState('Pinned');

  return (
    <div className="max-w-[1200px] w-full mx-auto min-h-screen bg-white flex flex-col">
      {/* Header Title */}
      <div className="pt-6 text-center text-sm font-semibold text-gray-800">
        Delivery Queue
      </div>

      {/* Tabs */}
      <div className="flex justify-around mt-4 border-b border-gray-200">
        <button
          className={`pb-2 font-medium ${
            activeTab === 'Pinned'
              ? 'text-green-700 border-b-2 border-green-700'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('Pinned')}
        >
          Pinned
        </button>
        <button
          className={`pb-2 font-medium ${
            activeTab === 'All Orders'
              ? 'text-green-700 border-b-2 border-green-700'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('All Orders')}
        >
          All Orders
        </button>
      </div>

      {/* Search bar only for All Orders */}
      {activeTab === 'All Orders' && (
        <div className="px-4 mt-4">
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>
      )}


  <div className="flex flex-col items-center justify-center flex-1 mt-20">
        {/* Blue Circle Background */}
        <div className="relative">
          <div className="w-48 h-48 bg-blue-100 rounded-full flex items-center justify-center">
            {/* Two floating quotation cards */}
            <div className="absolute -top-6 left-10 h-13 w-50 bg-white shadow-md rounded-xl flex items-center p-2 mt-16">
              <FaSearch className="text-blue-500 text-xl mr-3" />
              <div className="flex flex-col gap-1">
                <div className="h-2 w-20 bg-gray-200 rounded"></div>
                <div className="h-2 w-16 bg-gray-200 rounded"></div>
              </div>
            </div>

            <div className="absolute top-10  w-50 h-13 bg-white shadow-md rounded-xl flex items-center p-2 mt-15">
              <FaSearch className="text-blue-500 text-xl mr-3" />
              <div className="flex flex-col gap-1">
                <div className="h-2 w-20 bg-gray-200 rounded"></div>
                <div className="h-2 w-16 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>


        <p className="text-green-800 font-medium text-sm">Nothing found</p>
      </div>

      {/* Bottom Nav */}
      <div className="flex justify-around border-t border-gray-200 py-3">
        <div className="flex flex-col items-center text-green-800">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M3 3h18l-1 13H4L3 3z" />
            <path d="M16 21a1 1 0 100-2 1 1 0 000 2zm-8 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          <span className="text-xs">Delivery Queue</span>
        </div>
        <div className="flex flex-col items-center text-gray-500">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
       <Link to="/additem">
          <span className="text-xs">Inventory</span>
       </Link>
        </div>
        <div className="flex flex-col items-center text-gray-500">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zM4 22c0-2.7 3.6-4 8-4s8 1.3 8 4" />
          </svg>
          <Link to="/profile">
          <span className="text-xs">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DeliveryQueue;
