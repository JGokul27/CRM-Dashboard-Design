import React from "react";
import { FiSearch } from "react-icons/fi";
import { FiSettings } from "react-icons/fi";
import { FiBell } from "react-icons/fi";
import { FiUser } from "react-icons/fi";

const today = new Date();

const dayName = today.toLocaleDateString("en-US", { weekday: "short" });

const day = today.getDate();

const month = today.toLocaleDateString("en-US", { month: "short" });

const formattedDate = `Today, ${dayName}, ${day} ${month}`;

const Navbar = () => {
  return (
    <div className="navbar flex items-center justify-between w-full">
      <div className="nav-left flex items-center gap-4">
        <div className="relative w-72">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-800 text-lg" />

          <input
            placeholder="Search"
            className="w-full rounded-2xl border-0 bg-white py-3 pl-12 pr-4 text-sm 
        outline-none"
          />
        </div>
        <p className="text-sm text-blue-800 font-semibold">{formattedDate}</p>
      </div>

      <div className="navright flex items-center gap-4">
        <div className="setting bg-white p-4 rounded-2xl cursor-pointer">
            <FiSettings className="text-gray-800 text-lg" />
        </div>
        <div className="notification bg-white p-4 rounded-2xl cursor-pointer">
            <FiBell className="text-gray-800 text-lg" />
        </div>
        <div className="profile bg-white p-4 rounded-2xl cursor-pointer">
            <FiUser className="text-gray-800 text-lg" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
