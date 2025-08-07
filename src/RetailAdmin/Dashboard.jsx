

import React, { useState, useEffect } from "react";
import {
  FaUsers,
  FaChartLine,
  FaTimesCircle,
} from "react-icons/fa";
import { Doughnut, Line, Bar } from "react-chartjs-2";
import "chart.js/auto";

import { MdLocalShipping, MdOutlineCancel, MdCheckCircle } from "react-icons/md";
import { FaChartBar, FaClipboardList } from "react-icons/fa";

import { BsGlobe } from "react-icons/bs";
import { PiCoffeeFill } from "react-icons/pi";
import { MdFastfood } from "react-icons/md";
import { FaDollarSign, FaFileAlt, FaCheckCircle, FaHourglassHalf } from "react-icons/fa";


const recentOrders = [
  {
    id: "ORD1025",
    image: "/men6.jpg",
    menu: "Salmon Sushi Roll",
    category: "Seafood",
    qty: 3,
    amount: "₹30.00",
    customer: "Dana White",
    status: "On Process",
  },
  {
    id: "ORD1026",
    image: "/men9.jpg",
    menu: "Spaghetti Carbonara",
    category: "Pasta",
    qty: 1,
    amount: "₹15.00",
    customer: "Eve Carter",
    status: "Cancelled",
  },
  {
    id: "ORD1027",
    image: "/men10.jpg",
    menu: "Classic Cheeseburger",
    category: "Burger",
    qty: 1,
    amount: "₹10.00",
    customer: "Charlie Brown",
    status: "Completed",
  },
];

const reviews = [
  {
    id: "rev001",
    title: "Elegant Silk Kurti",
    desc: "The fabric is so soft and comfortable. Perfect for festive occasions. Highly recommended!",
    name: "Meera S.",
    date: "July 22, 2025",
    stars: 5,
    image: "/men10.jpg",
  },
  {
    id: "rev002",
    title: "Classic Men's Sherwani",
    desc: "Fitting is perfect and the embroidery looks rich. Wore it to a wedding and received many compliments.",
    name: "Ravi K.",
    date: "July 28, 2025",
    stars: 4.5,
    image: "/men7.jpg",
  },
  {
    id: "rev003",
    title: "Floral Anarkali Gown",
    desc: "Loved the pastel tones and flare. Great quality stitching and detailing!",
    name: "Anika R.",
    date: "August 1, 2025",
    stars: 4,
    image: "/men9.jpg",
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
  labels: ["Kurtis", "Shirts", "Lehengas", "Kidswear"],
  datasets: [
    {
      data: [40, 25, 20, 15],
      backgroundColor: ["#f43f5e", "#3b82f6", "#fbbf24", "#10b981"],
      hoverOffset: 4,
    },
  ],
};


const lineData = {
  labels: [
    "Jan", "Feb", "Mar", "Apr", "May",
    "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ],
  datasets: [
    {
      label: "Men",
      data: [60, 62, 58, 65, 70, 75, 80, 85, 78, 73, 68, 65],
      borderColor: "#3b82f6", // blue
      backgroundColor: "transparent",
      tension: 0.4,
      pointBorderColor: "#3b82f6",
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
    },
    {
      label: "Women",
      data: [55, 57, 60, 64, 72, 78, 75, 82, 77, 70, 65, 60],
      borderColor: "#e11d48", // rose
      backgroundColor: "transparent",
      tension: 0.4,
      pointBorderColor: "#e11d48",
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
    },
    {
      label: "Kids",
      data: [50, 53, 55, 58, 62, 67, 70, 72, 68, 64, 61, 59],
      borderColor: "#10b981", // green
      backgroundColor: "transparent",
      tension: 0.4,
      pointBorderColor: "#10b981",
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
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
  { type: "Delivered", count: 120, percent: 75 },
  { type: "Cancelled", count: 15, percent: 10 },
  { type: "Shipping", count: 20, percent: 12 },
  { type: "Online", count: 5, percent: 3 },
];

const summaryData = [
  {
    title: "Total Sales",
    value: "₹20,436.76",
    change: true,
    icon: <FaDollarSign />,
    bgColor: "bg-green-100",
    iconBg: "bg-green-200 text-green-600",
    round1 : "bg-green-500",
    round2 : "bg-green-500"
  },
  {
    title: "Total Orders",
    value: "12,400",
    change: true,
    icon: <FaFileAlt />,
    bgColor: "bg-blue-100",
    iconBg: "bg-blue-200 text-blue-600",
    round1 : "bg-blue-500",
    round2 : "bg-blue-500"
  },
  {
    title: "Completed Order",
    value: "10,500",
    change: true,
    icon: <FaCheckCircle />,
    bgColor: "bg-orange-100",
    iconBg: "bg-orange-200 text-orange-600",
    round1 : "bg-orange-500",
    round2 : "bg-orange -500"
  },
  {
    title: "Pending Order",
    value: "1900",
    change: true,
    icon: <FaHourglassHalf />,
    bgColor: "bg-rose-100",
    iconBg: "bg-rose-200 text-rose-600",
    round1 : "bg-rose-500",
    round2 : "bg-rose-500"
  },
];



  return (
    <div className="px-0 py-7 space-y-3 min-h-screen">
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {summaryData.map((card, i) => (
        <div
          key={i}
          className={`relative overflow-hidden rounded-xl p-2 hover:cursor-pointer ${card.bgColor}`}
        >
          {/* Decorative circle */}
          <div className={`absolute bottom-0 right-0 w-32 h-32 ${card.round1} opacity-30 rounded-full translate-x-1/3 translate-y-1/3`}></div>
          <div className={`absolute bottom-0 right-0 w-25 h-25 ${card.round2} opacity-40 rounded-full translate-x-1/3 translate-y-1/3`}></div>

          <div className="flex items-start justify-between">
            {/* Icon circle */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${card.iconBg}`}>
              {card.icon}
            </div>
          </div>

          {/* Content */}
          <div className="mt-6">
            <p className="text-sm text-gray-600 font-medium">{card.title}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{card.value}</h3>
          </div>
        </div>
      ))}
    </div>

     <div className="grid grid-cols-1 py-8 lg:grid-cols-3 gap-4">
  {/* Line Chart */}
  <div className="lg:col-span-2 bg-white rounded-2xl shadow p-5">
    <h2 className="text-lg font-semibold mb-4">Revenue</h2>
    <Line
      data={lineData}
      options={{
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: "top",
            labels: {
              usePointStyle: true,
              pointStyle: "circle",
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            min: 30,
            max: 85,
            ticks: {
              stepSize: 10,
            },
          },
        },
      }}
    />
  </div>

  {/* Doughnut Chart */}
 <div className="bg-white rounded-2xl shadow-xl p-6 border border-[#f3e5da]">
  <h2 className="text-lg font-bold text-[#6b4c3b] mb-6 text-center uppercase tracking-wide">Top Categories</h2>

  <div className="relative flex justify-center items-center">
    {/* Circle Background Ring */}
    <div className="absolute h-48 w-48 rounded-full border-4 border-dashed border-[#ffe4c7] z-0"></div>

    {/* Doughnut Chart */}
    <div className="relative h-40 w-40 z-10">
      <Doughnut
        data={doughnutData}
        options={{
          plugins: {
            legend: { display: false },
          },
          cutout: "68%",
          responsive: true,
        }}
      />
      {/* Center Percentage */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#6b4c3b]">
        <p className="text-xs font-medium">Total</p>
        <p className="text-xl font-bold">
          {doughnutData.datasets[0].data.reduce((a, b) => a + b, 0)}%
        </p>
      </div>
    </div>
  </div>

  {/* Legends */}
  <div className="mt-6 space-y-3">
    {doughnutData.labels.map((label, idx) => (
      <div key={idx} className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[idx] }}
          />
          <span className="text-[#6b4c3b] font-medium">{label}</span>
        </div>
        <span className="bg-[#fff5ed] text-[#ff6a00] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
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
          Icon = PiCoffeeFill;
        } else if (lowerType.includes("cancelled")) {
          Icon = MdFastfood;
        } else if (lowerType.includes("shipping")) {
          Icon = MdLocalShipping;
        } else if (lowerType.includes("online")) {
          Icon = BsGlobe;
        } else {
          Icon = FaClipboardList;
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
                  <p className="text-sm font-medium">{type.type}  { type.percent }%</p>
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
    <div className="] rounded-2xl mt-8 shadow-xl p-6">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
    <h2 className="text-xl font-bold text-[#6b4c3b] tracking-wide">Recent Dress Orders</h2>

    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
      <input
        type="text"
        placeholder="Search by customer, style, or ID"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-[#e8d8cb] rounded-md px-4 py-2 text-sm w-full sm:w-64 bg-white focus:outline-none focus:ring-2 focus:ring-[#ff6a00]"
      />
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border border-[#e8d8cb] rounded-md px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#ff6a00]"
      >
        <option value="all">All</option>
        <option value="today">Today</option>
        <option value="week">This Week</option>
        <option value="month">This Month</option>
      </select>
    </div>
  </div>

  {/* Table */}
  <div className="overflow-x-auto rounded-xl">
    <table className="min-w-[720px] w-full text-sm">
      <thead className="bg-[#fff3e8] text-left">
        <tr>
          <th className="py-3 px-4 font-semibold">Order ID</th>
          <th className="py-3 px-4 font-semibold">Photo</th>
          <th className="py-3 px-4 font-semibold">Dress</th>
          <th className="py-3 px-4 font-semibold">Qty</th>
          <th className="py-3 px-4 font-semibold">Amount</th>
          <th className="py-3 px-4 font-semibold">Customer</th>
          <th className="py-3 px-4 font-semibold">Status</th>
        </tr>
      </thead>
      <tbody>
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order, i) => (
            <tr key={i} className="hover:cursor-pointer hover:bg-[#fff8f3] transition">
              <td className="py-4 px-4">{order.id}</td>
              <td className="py-4 px-4">
                <img
                  className="w-16 h-16 object-cover rounded-xl border border-[#f7e2d4]"
                  src={order.image}
                  alt={order.menu}
                />
              </td>
              <td className="py-4 px-4">
                <div className="flex flex-col">
                  <span className="font-medium">{order.menu}</span>
                  <span className="text-xs text-gray-400">{order.category}</span>
                </div>
              </td>
              <td className="py-4 px-4">{order.qty}</td>
              <td className="py-4 px-4 font-semibold text-[#ff6a00]">{order.amount}</td>
              <td className="py-4 px-4">{order.customer}</td>
              <td className="py-4 px-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Cancelled"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status}
                </span>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center py-6 text-gray-500 italic">
              No dress orders found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>


      {/* Customer Reviews */}
   <div className="py-10">
  <h2 className="text-xl font-bold mb-6 tracking-wide text-center">Customer Dress Reviews</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {reviews.map((review, idx) => (
      <div
        key={idx}
        className="p-5 rounded-3xl shadow-md hover:scale-102 transition-all duration-300 hover:shadow-lg "
      >
        <div className="flex flex-col gap-3">
          {/* Dress Image */}
          <div className="w-full h-44 rounded-xl overflow-hidden border border-[#f7e2d4]">
            <img
              src={review.image}
              alt="Dress Review"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Review Text */}
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-1">{review.title}</h3>
            <p className="text-sm leading-relaxed">{review.desc}</p>
          </div>

          {/* Reviewer Info */}
          <div className="text-sm mt-3 flex justify-between items-center">
            <div>
              <p className="font-medium">{review.name}</p>
              <p className="text-xs text-gray-500">{review.date}</p>
            </div>
            <span className="bg-white px-3 py-1 text-[#fbbf24] font-bold text-sm rounded-full shadow border border-[#fbd8a8]">
              ⭐ {review.stars}
            </span>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

    </div>
  );
};

export default Dashboard;



