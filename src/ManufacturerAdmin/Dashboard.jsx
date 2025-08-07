

import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Doughnut } from "react-chartjs-2";
import { FaTshirt, FaUsers, FaMoneyBillWave } from "react-icons/fa";
import { MdLocalShipping, MdInventory2 } from "react-icons/md";
import {  FaBoxOpen, FaBan } from "react-icons/fa";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
} from "chart.js";

ChartJS.register(ArcElement, ChartTooltip, ChartLegend);

import {
  
  FaDollarSign,
  FaChartLine,
  FaTimesCircle
} from "react-icons/fa";


const summaryData = [
  {
    title: "Total Orders",
    value: "48,652",
    icon: <FaChartLine />,
    change: "1.58%",
  },
  {
    title: "Total Customers",
    value: "1,248",
    icon: <FaUsers />,
    change: "0.42%",
  },
  {
    title: "Total Revenue",
    value: "₹215,86",
    icon: <FaDollarSign />,
    change: "2.36%",
  },
  {
    title: "Products",
    value: "538",
    icon: <FaBoxOpen />,
    change: "0.73%",
  },
  {
    title: "Cancelled Orders",
    value: "126",
    icon: <FaBan />,
    change: "-1.24%",
  },
];

// Monthly data
const chartData = [
  { name: "Jan", Orders: 1100, Revenue: 420000, Products: 50 },
  { name: "Feb", Orders: 1150, Revenue: 460000, Products: 52 },
  { name: "Mar", Orders: 1230, Revenue: 500000, Products: 55 },
  { name: "Apr", Orders: 1400, Revenue: 590000, Products: 58 },
  { name: "May", Orders: 1380, Revenue: 570000, Products: 60 },
  { name: "Jun", Orders: 1420, Revenue: 610000, Products: 62 },
  { name: "Jul", Orders: 1480, Revenue: 630000, Products: 65 },
];

// Inventory Distribution
const doughnutData = {
  labels: ["T-Shirts", "Hoodies", "Pants", "Jackets"],
  datasets: [
    {
      data: [200, 120, 100, 120],
      backgroundColor: ["#10b981", "#60a5fa", "#f59e0b", "#ef4444"],
      borderWidth: 2,
    },
  ],
};

const Dashboard = () => {
  return (
    <div className="md:p-6 space-y-10">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-5 gap-2">
        {summaryData.map((card, i) => (
          <div key={i} className="bg-white rounded-2xl shadow p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-md flex items-center justify-center text-xl">
                {card.icon}
              </div>
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <h2 className="text-2xl font-bold">{card.value}</h2>
              </div>
            </div>
            <p className="text-green-500 text-xs sm:text-sm">↑ {card.change}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="col-span-1 lg:col-span-2 bg-white rounded-xl md:p-6 shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-700 p-2">
            Monthly Order & Revenue
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 12 }} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="Orders"
                fill="#6366f1"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="Revenue"
                fill="#f97316"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Doughnut Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Inventory Distribution
          </h3>
          <div className="w-full max-w-xs flex justify-center">
            <Doughnut data={doughnutData} />
          </div>
        </div>
      </div>

     {/* Recent Orders */}
<div className="bg-white rounded-xl shadow-md overflow-x-auto p-6">
  <h3 className="text-lg font-semibold mb-4 text-gray-700">
    Recent Orders
  </h3>
  <div className="overflow-x-auto rounded-xl">
    <table className="min-w-[640px] w-full text-sm">
      <thead className="bg-bgcolor">
        <tr>
          <th className="py-3 px-4 text-left">Order ID</th>
          <th className="py-3 px-4 text-left">Customer</th>
          <th className="py-3 px-4 text-left">Status</th>
          <th className="py-3 px-4 text-left">Amount</th>
          <th className="py-3 px-4 text-left">Date</th>
        </tr>
      </thead>
      <tbody className="text-gray-700">
        {[
          {
            id: "#ORD-1001",
            customer: "John Doe",
            status: "Delivered",
            amount: "$250.00",
            date: "Aug 2, 2025",
          },
          {
            id: "#ORD-1002",
            customer: "Sarah Smith",
            status: "Pending",
            amount: "$180.00",
            date: "Aug 1, 2025",
          },
          {
            id: "#ORD-1003",
            customer: "Michael Lee",
            status: "Cancelled",
            amount: "$0.00",
            date: "Jul 31, 2025",
          },
          {
            id: "#ORD-1004",
            customer: "Emily Brown",
            status: "Delivered",
            amount: "$320.00",
            date: "Jul 30, 2025",
          },
        ].map((order, i) => (
          <tr
            key={i}
            className="border-t border-gray-200 hover:bg-gray-50 transition"
          >
            <td className="py-3 px-4 font-medium">{order.id}</td>
            <td className="py-3 px-4">{order.customer}</td>
            <td
              className={`py-3 px-4 font-semibold ${
                order.status === "Delivered"
                  ? "text-green-500"
                  : order.status === "Cancelled"
                  ? "text-red-500"
                  : "text-yellow-500"
              }`}
            >
              {order.status}
            </td>
            <td className="py-3 px-4">{order.amount}</td>
            <td className="py-3 px-4">{order.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


      {/* Line Chart */}
      <div className="bg-white rounded-xl sm:p-6 shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Product Growth Trend
        </h3>
        <ResponsiveContainer width="95%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Orders" stroke="#6366f1" />
            <Line type="monotone" dataKey="Revenue" stroke="#f97316" />
            <Line type="monotone" dataKey="Products" stroke="#10b981" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;


