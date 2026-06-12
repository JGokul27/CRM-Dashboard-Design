import React from "react";
import { MdArrowOutward } from "react-icons/md";
import { IoCheckmark, IoPerson } from "react-icons/io5";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const pieData = [
  { name: "MacBook", value: 25 },
  { name: "Watch", value: 20 },
  { name: "Headphones", value: 18 },
  { name: "AirPods", value: 12 },
  { name: "Accessories", value: 25 },
];

const COLORS = ["#F4A261", "#4F6BFF", "#F4C542", "#FF7D7D", "#57D98D"];

const OrdersSection = () => {
  return (
    <div className="grid grid-cols-[1fr_1fr_2fr] gap-4 h-80">
      {/* Orders Card */}
      <div className="relative bg-white p-6 rounded-3xl rounded-br-none border border-gray-100 flex flex-col justify-between">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
          <IoCheckmark className="text-lg text-gray-800" />
        </div>

        <div className="absolute top-30 -right-8 z-50 w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
          <MdArrowOutward className="text-white text-lg" />
        </div>

        <div>
          <div className="flex items-end gap-2">
            <h2 className="text-5xl font-semibold text-gray-900">98</h2>
            <span className="text-2xl text-gray-700">orders</span>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            12 orders
            <span className="text-red-400"> are awaiting confirmation.</span>
          </p>
        </div>
      </div>

      {/* Customers Card */}
      <div className="relative bg-white p-6 rounded-3xl rounded-br-none border border-gray-100 flex flex-col justify-between overflow-hidden">
        <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-blue-50 blur-2xl"></div>

        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center z-10">
          <IoPerson className="text-lg text-gray-800" />
        </div>

        <div className="z-10">
          <div className="flex items-end gap-2">
            <h2 className="text-5xl font-semibold text-gray-900">17</h2>
            <span className="text-2xl text-gray-700">customers</span>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            17 customers
            <span className="text-red-400"> are waiting for response.</span>
          </p>
        </div>
      </div>

      {/* Sales By Category */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-8">
            <h3 className="text-2xl font-semibold text-gray-900">
              Sales by Category
            </h3>

            <p className="text-md mt-1 bg-gray-100 rounded-1xl px-2 py-1.5 text-gray-600">This month vs last</p>
          </div>

          <button className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
            <MdArrowOutward className="text-white text-lg" />
          </button>
        </div>

        <div className="grid grid-cols-[250px_1fr] items-center gap-8">
          {/* Donut Chart */}
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Category List */}
          <div className="space-y-4">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />

                <span className="text-md text-gray-700">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersSection;
