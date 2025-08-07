import React, { useState, useEffect } from "react";

import { Doughnut, Line, Bar } from "react-chartjs-2";
import "chart.js/auto";


import { BsBagCheckFill, BsGlobe } from "react-icons/bs";
import { MdOutlineAssignmentReturn } from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import {
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
  FaUserTie,
  FaTruck,
  FaUndo,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";
import CustomerReviews from "./Reviews/Customer";

const recentOrders = [
  {
    id: "ORD2025",
    image: "/Images/1.jpg",
    menu: "Floral Summer Dress",
    category: "Dresses",
    qty: 2,
    amount: "$80.00",
    customer: "Sophia Lee",
    status: "On Process",
  },
  {
    id: "ORD2026",
    image: "/Images/2.jpg",
    menu: "Cotton Graphic T-Shirt",
    category: "T-Shirts",
    qty: 1,
    amount: "$25.00",
    customer: "Liam Johnson",
    status: "Cancelled",
  },
  {
    id: "ORD2027",
    image: "/Images/3.jpg",
    menu: "Denim Jacket",
    category: "Jackets",
    qty: 1,
    amount: "$60.00",
    customer: "Olivia Martin",
    status: "Completed",
  },
];


const reviews = [
  {
    id: "rev001",
    title: "Elegant Evening Gown",
    desc: "Absolutely stunning! The fabric is high quality and fits like a dream.",
    name: "Sophia L.",
    date: "July 28, 2025",
    stars: 5,
    image: "/Images/1.jpg",
  },
  {
    id: "rev002",
    title: "Casual Summer Dress",
    desc: "Light, breathable, and perfect for the heat. Got many compliments!",
    name: "Ava W.",
    date: "July 27, 2025",
    stars: 4.5,
    image: "/Images/2.jpg",
  },
  {
    id: "rev003",
    title: "Denim Jacket",
    desc: "Stylish and durable. A must-have in any wardrobe. True to size!",
    name: "Emily R.",
    date: "July 26, 2025",
    stars: 4,
    image: "/Images/3.jpg",
  },
];



const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [filteredOrders, setFilteredOrders] = useState([]);

  useEffect(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const filterByDate = () => true; // Placeholder — you can enhance it if you add actual date fields

    const filtered = recentOrders.filter((order) => {
      return (
        (order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.menu.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.id.toString().includes(searchTerm)) &&
        filterByDate(order.date)
      );
    });

    setFilteredOrders(filtered);
  }, [searchTerm, filter]);



  const doughnutData = {
    labels: ["Casual Wear", "Formal Wear", "Ethnic Wear", "Party Wear"],
    datasets: [
      {
        data: [35, 25, 20, 20], // % distribution of orders by category
        backgroundColor: ["#FF7F50", "#FDB45C", "#46BFBD", "#F7464A"],
        borderWidth: 0,
      },
    ],
  };


  const lineData = {
    labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    datasets: [
      {
        label: "Income",
        data: [10000, 12000, 9500, 14000, 16580, 13000, 18000, 19500],
        borderColor: "#FF7F50",
        backgroundColor: "transparent",
        tension: 0.4,
      },
      {
        label: "Expense",
        data: [6000, 8000, 7000, 10000, 8200, 9500, 9000, 9700],
        borderColor: "#000",
        backgroundColor: "transparent",
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Orders",
        data: [120, 130, 140, 185, 150, 145, 135],
        backgroundColor: [
          "#FFE5D9", "#FFE5D9", "#FFE5D9", "#FF7F50", "#FFE5D9", "#FFE5D9", "#FFE5D9",
        ],
      },
    ],
  };

  const orderTypes = [
    { type: "Delivered", count: 320, percent: 72 },
    { type: "Returned", count: 18, percent: 4 },
    { type: "Processing", count: 90, percent: 20 },
    { type: "Cancelled", count: 15, percent: 4 },
  ];

  const summaryData = [
    {
      title: "Total Orders",
      value: "12,400",
      icon: <FaShoppingCart size={24} />,
      bgColor: "bg-blue-100",
      iconBg: "bg-blue-200 text-blue-600",
      round1: "bg-blue-500",
      round2: "bg-blue-500",
    },
    {
      title: "Total Products",
      value: "4,680",
      icon: <FaBoxOpen size={24} />,
      bgColor: "bg-purple-100",
      iconBg: "bg-purple-200 text-purple-600",
      round1: "bg-purple-500",
      round2: "bg-purple-500",
    },
    {
      title: "Total Customers",
      value: "3,980",
      icon: <FaUsers size={24} />,
      bgColor: "bg-green-100",
      iconBg: "bg-green-200 text-green-600",
      round1: "bg-green-500",
      round2: "bg-green-500",
    },
    {
      title: "Total Dealers",
      value: "120",
      icon: <FaUserTie size={24} />,
      bgColor: "bg-yellow-100",
      iconBg: "bg-yellow-200 text-yellow-600",
      round1: "bg-yellow-500",
      round2: "bg-yellow-500",
    },
    {
      title: "Delivery Orders",
      value: "10,100",
      icon: <FaTruck size={24} />,
      bgColor: "bg-teal-100",
      iconBg: "bg-teal-200 text-teal-600",
      round1: "bg-teal-500",
      round2: "bg-teal-500",
    },
    {
      title: "Return Orders",
      value: "320",
      icon: <FaUndo size={24} />,
      bgColor: "bg-pink-100",
      iconBg: "bg-pink-200 text-pink-600",
      round1: "bg-pink-500",
      round2: "bg-pink-500",
    },
    {
      title: "Cancelled Orders",
      value: "270",
      icon: <FaTimesCircle size={24} />,
      bgColor: "bg-rose-100",
      iconBg: "bg-rose-200 text-rose-600",
      round1: "bg-rose-500",
      round2: "bg-rose-500",
    },
    {
      title: "Completed Orders",
      value: "10,500",
      icon: <FaCheckCircle size={24} />,
      bgColor: "bg-orange-100",
      iconBg: "bg-orange-200 text-orange-600",
      round1: "bg-orange-500",
      round2: "bg-orange-500",
    },
  ];

  return (
    <div className="px-0 py-7 space-y-3 min-h-screen ">

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryData.map((card, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-xl p-4 transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl ${card.bgColor}`}
          >
            {/* Decorative circles with hover effect */}
            <div
              className={`absolute bottom-0 right-0 w-32 h-32 ${card.round1} opacity-30 rounded-full translate-x-1/3 translate-y-1/3 transition-all duration-300 group-hover:opacity-50 group-hover:scale-110`}
            ></div>

            <div
              className={`absolute bottom-0 right-0 w-24 h-24 ${card.round2} opacity-40 rounded-full translate-x-1/3 translate-y-1/3 transition-all duration-300 group-hover:opacity-60 group-hover:scale-105`}
            ></div>

            <div className="flex items-start justify-between">
              {/* Icon circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${card.iconBg}`}
              >
                {card.icon}
              </div>
            </div>

            {/* Text Content */}
            <div className="mt-6">
              <p className="text-sm text-gray-600 font-medium">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>



      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 py-8">
        {/* Line Chart: Total Revenue */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-5">
          <h2 className="text-lg font-semibold mb-4">Total Revenue</h2>
          <div className="w-full h-[300px]">
            <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Doughnut Chart: Top Categories */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-lg font-semibold mb-4">Top Categories</h2>
          <div className="w-full max-w-[250px] mx-auto">
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>

          {/* Category Details */}
          <div className="mt-6 space-y-3">
            {doughnutData.labels.map((label, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[idx] }}
                  ></span>
                  <span className="font-medium">{label}</span>
                </div>
                <span className="text-gray-500">
                  {doughnutData.datasets[0].data[idx]}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Orders & Order Types */}
      <div className="grid grid-cols-1 py-5 md:grid-cols-2 gap-4">
        {/* Orders Overview */}
        <div className="bg-white rounded-2xl shadow p-5">
          <div className="flex items-center gap-2 mb-4">
            {/* <FaChartBar className="text-orange-500 text-xl" /> */}
            <h2 className="text-lg font-semibold">Orders Overview</h2>
          </div>
          <Bar data={barData} />
        </div>

        <div className="bg-white rounded-2xl shadow p-5">
          <div className="flex items-center gap-2 mb-10">
            <h2 className="text-lg font-semibold">Order Types</h2>
          </div>

          {orderTypes.map((type, idx) => {


            let Icon;
            const lowerType = type.type.toLowerCase();

            if (lowerType.includes("delivered")) {
              Icon = BsBagCheckFill; // Shopping bag with check mark
            } else if (lowerType.includes("cancelled")) {
              Icon = FaTimesCircle; // Red cancel icon
            } else if (lowerType.includes("processing") || lowerType.includes("shipping")) {
              Icon = FaTruck; // Truck icon
            } else if (lowerType.includes("returned")) {
              Icon = MdOutlineAssignmentReturn; // Return arrow
            } else if (lowerType.includes("online")) {
              Icon = BsGlobe; // Globe icon for online orders
            } else {
              Icon = AiOutlineShoppingCart; // Default: shopping cart
            }

            return (
              <div key={idx} className="mb-10">
                <div className="flex items-center gap-3">
                  {/* Icon */}
                  <div className="flex-shrink-0 bg-LightOrange p-3 rounded-full text-white">
                    <Icon className="text-lg" />
                  </div>

                  {/* Type and progress bar */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">{type.type}  {type.percent}%</p>
                      <p className="text-xs text-gray-500">{type.count} orders</p>
                    </div>
                    <div className="w-full bg-gray-200 h-4 rounded-full">
                      <div
                        className="h-4 rounded-full bg-black"
                        style={{ width: `${type.percent}%` }}
                      ></div>

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      {/* Recent Orders */}
      <div className="bg-white rounded-2xl mt-8 shadow p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search by customer, menu, or ID"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full sm:w-64"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl">
          <table className="min-w-[640px] w-full text-sm">
            <thead className="bg-bgcolor">
              <tr className="text-left">
                <th className="py-3 px-1">Order ID</th>
                <th className="py-3 px-1">Photo</th>
                <th className="py-3 px-1">Menu</th>
                <th className="py-3 px-1">Qty</th>
                <th className="py-3 px-1">Amount</th>
                <th className="py-3 px-1">Customer</th>
                <th className="py-3 px-1">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, i) => (
                  <tr key={i}>
                    <td className="py-3 px-1">{order.id}</td>
                    <td className="py-3 px-1"><img className="bg-gray p-2 rounded-lg object-contain w-17 h-17" src={order.image} alt="" /></td>
                    <td className="py-3 px-1">
                      {order.menu}{" "}
                      <span className="text-gray-400 text-xs">({order.category})</span>
                    </td>
                    <td className="py-3 px-1">{order.qty}</td>
                    <td className="py-3 px-1">{order.amount}</td>
                    <td className="py-3 px-1">{order.customer}</td>
                    <td className="py-3 px-1">
                      <span
                        className={`px-2 py-1 rounded-full text-xs text-white ${order.status === "Completed"
                          ? "bg-green-500"
                          : order.status === "Cancelled"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                          }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>


      <div className="py-8 ">
        <h2 className="text-lg font-semibold mb-4">Customer Reviews</h2>
        <CustomerReviews />
      </div>



    </div>
  );
};

export default Dashboard;

