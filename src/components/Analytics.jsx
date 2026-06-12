import React from "react";
import { FiArrowDown, FiArrowUp } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "1 AUG", revenue: 22000 },
  { day: "2 AUG", revenue: 9000 },
  { day: "3 AUG", revenue: 13000 },
  { day: "4 AUG", revenue: 12500 },
  { day: "5 AUG", revenue: 15500 },
  { day: "6 AUG", revenue: 20500 },
  { day: "7 AUG", revenue: 24500 },
  { day: "8 AUG", revenue: 20800 },
];

const Analytics = () => {
  return (
    <div className="analytics px-6 rounded-2xl">
      <div className="grid grid-cols-[50%_50%] gap-4 h-100">
        {/* Left Cards */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-max">
          {/* Card 1 */}
          <div className="cards flex flex-col justify-center h-max w-full bg-[#4e3eff] px-8 py-6 rounded-3xl rounded-br-none border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-200 text-lg">Total revenue</p>
              <div className="arrow-btn p-3 bg-gray-100 rounded-full">
                <MdArrowOutward className="text-gray-900 text-lg" />
              </div>
            </div>

            <div className="values flex items-center justify-between my-4">
              <p className="text-3xl font-semibold text-white">$24,580</p>

              <div className="flex items-center px-2 py-1 bg-green-200 text-green-700 rounded-full">
                <FiArrowUp className="text-sm" />
                <span>12.5%</span>
              </div>
            </div>

            <p className="text-sm text-gray-100">
              This month vs last
            </p>
          </div>

          {/* Card 2 */}
          <div className="cards flex flex-col justify-center h-max w-full bg-white px-8 py-6 rounded-3xl rounded-bl-none border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 text-lg">Total orders</p>
              <div className="arrow-btn p-3 bg-gray-100 rounded-full">
                <MdArrowOutward className="text-gray-900 text-lg" />
              </div>
            </div>

            <div className="values flex items-center justify-between my-4">
              <p className="text-3xl font-bold text-gray-900">35</p>

              <div className="flex items-center px-2 py-1 bg-[#f87066] text-white rounded-full">
                <FiArrowDown className="text-sm" />
                <span>12.5%</span>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              This month vs last
            </p>
          </div>

          {/* Card 3 */}
          <div className="cards flex flex-col justify-center h-max w-full bg-white px-8 py-6 rounded-3xl rounded-tr-none border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 text-lg">Total visitors</p>
              <div className="arrow-btn p-3 bg-gray-100 rounded-full">
                <MdArrowOutward className="text-gray-900 text-lg" />
              </div>
            </div>

            <div className="values flex items-center justify-between my-4">
              <p className="text-3xl font-bold text-gray-900">
                45,600
              </p>

              <div className="flex items-center px-2 py-1 bg-[#f87066] text-white rounded-full">
                <FiArrowDown className="text-sm" />
                <span>12.5%</span>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              This month vs last
            </p>
          </div>

          {/* Card 4 */}
          <div className="cards flex flex-col justify-center h-max w-full bg-white px-8 py-6 rounded-3xl rounded-tl-none border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-800 text-lg">Net profit</p>
              <div className="arrow-btn p-3 bg-gray-100 rounded-full">
                <MdArrowOutward className="text-gray-900 text-lg" />
              </div>
            </div>

            <div className="values flex items-center justify-between my-4">
              <p className="text-3xl font-bold text-gray-900">
                $65,450
              </p>

              <div className="flex items-center px-2 py-1 bg-green-200 text-green-700 rounded-full">
                <FiArrowUp className="text-sm" />
                <span>12.5%</span>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              This month vs last
            </p>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bar h-max bg-white px-6 py-6 rounded-3xl border border-gray-100">
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-semibold text-gray-900">
                Revenue
              </h2>

              <p className="text-sm bg-gray-100 rounded-1xl px-2 py-1.5 text-gray-600">
                This month vs last
              </p>
            </div>

            <button className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center">
              <MdArrowOutward className="text-white text-xl" />
            </button>
          </div>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{
                  top: 10,
                  right: 20,
                  left: 10,
                  bottom: 10,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#F1F1F4"
                />

                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fill: "#A1A1AA",
                    fontSize: 13,
                  }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fill: "#A1A1AA",
                    fontSize: 13,
                  }}
                  tickFormatter={(value) =>
                    `$${value / 1000}k`
                  }
                />

                <Bar
                  dataKey="revenue"
                  fill="#4F46FF"
                  radius={[8, 8, 0, 0]}
                  barSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;