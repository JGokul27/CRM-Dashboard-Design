import React from "react";
import { FiCalendar } from "react-icons/fi";

const Hero = () => {
  return (
    <div className="hero p-6 rounded-2xl flex items-center justify-between">
      <div className="greetings">
        <h2 className="text-4xl font-bold text-gray-800">Hello, UserName!</h2>
        <p className="text-gray-600 py-2">
          This is what happening in your store this month.
        </p>
      </div>
      <div className="sort flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-3 bg-white rounded-xl border border-gray-100">
          <select className="text-sm font-medium bg-transparent outline-none cursor-pointer pr-2 text-gray-800">
            <option value="month">This month</option>
            <option value="week">This week</option>
            <option value="year">This year</option>
          </select>
        </div>
          <div className="calendar bg-white p-3 rounded-xl cursor-pointer">
            <FiCalendar className="text-gray-800 text-lg" />
          </div>
      </div>
    </div>
  );
};

export default Hero;
