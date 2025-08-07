import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const New_Orders = () => {
  const navigate = useNavigate();

  const [selectedTab, setSelectedTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDateFilter, setSelectedDateFilter] = useState("All");

  const tabs = ["All", "On Process", "PlacedOrders", "Canceled"];
  const dateFilters = ["All", "Today", "This Week", "This Month"];

  const orderData = [
    {
      id: "ORD1023",
      date: "2035-10-20 14:47",
      customer: "Alice Johnson",
      type: "Shop Customer",
      address: "-",
      qty: 1,
      amount: "$18.00",
      status: "PlacedOrders",
    },
    {
      id: "ORD1024",
      date: "2035-10-26 00:47",
      customer: "Bob Smith",
      type: "Cashondelivery",
      address: "-",
      qty: 2,
      amount: "$24.00",
      status: "PlacedOrders",
    },
    {
      id: "ORD1025",
      date: "2035-10-23 22:47",
      customer: "Charlie Brown",
      type: "Shop Customer",
      address: "-",
      qty: 1,
      amount: "$10.00",
      status: "PlacedOrders",
    },
    {
      id: "ORD1026",
      date: "2035-10-23 13:47",
      customer: "Dana White",
      type: "Shop Customer",
      address: "-",
      qty: 3,
      amount: "$30.00",
      status: "PlacedOrders",
    },
    {
      id: "ORD1027",
      date: "2035-10-26 15:47",
      customer: "Eve Carter",
      type: "Online",
      address: "123 Elm Street",
      qty: 1,
      amount: "$15.00",
      status: "PlacedOrders",
    },
  ];

  // Date filter logic
  const applyDateFilter = (orderDateStr) => {
    const orderDate = dayjs(orderDateStr);
    const now = dayjs();

    if (selectedDateFilter === "Today") {
      return orderDate.isSame(now, "day");
    }

    if (selectedDateFilter === "This Week") {
      const startOfWeek = now.startOf("week");
      const endOfWeek = now.endOf("week");
      return orderDate.isSameOrAfter(startOfWeek) && orderDate.isSameOrBefore(endOfWeek);
    }

    if (selectedDateFilter === "This Month") {
      return orderDate.isSame(now, "month");
    }

    return true; // For "All"
  };

  const filteredOrders = orderData.filter((order) => {
    const matchesTab = selectedTab === "All" || order.status === selectedTab;
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = applyDateFilter(order.date);

    return matchesTab && matchesSearch && matchesDate;
  });

  const statusColor = {
    PlacedOrders: "bg-[#ff6a00]/90 text-white",
   
  };

  const orderTypeColor = {
    "Shop Customer": "text-[#ff6a00] bg-[#ff6a00]/10",
    Cashondelivery: "text-[#fbc275] bg-[#fbc275]/20",
    Online: "text-[#1f2937] bg-[#1f2937]/10",
  };

  return (
    <div className="p-0 min-h-screen">
      <div className="bg-white rounded-xl p-2 shadow-sm">
        {/* Top Filters */}
        <div className="mb-4 flex flex-wrap gap-2 justify-between items-center">
          <div className="space-x-2 mb-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium m-1 ${
                  selectedTab === tab
                    ? "bg-[#ff6a00] text-white"
                    : "bg-[#ffe3d1] text-[#ff6a00] hover:bg-[#ffd4b3]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="text"
              placeholder="Search order ID, customer, etc"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm w-30 sm:w-72"
            />
            <select
              value={selectedDateFilter}
              onChange={(e) => setSelectedDateFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-2 py-1.5"
            >
              {dateFilters.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto rounded-xl">
          <table className="min-w-[640px] w-full text-sm">
            <thead className="bg-bgcolor">
              <tr>
                <th className="px-3 py-4.5">Order ID</th>
                <th className="px-3 py-4.5">Date</th>
                <th className="px-3 py-4.5">Customer</th>
                <th className="px-3 py-4.5">Order Type</th>
                <th className="px-3 py-4.5">Address</th>
                <th className="px-3 py-4.5">Qty</th>
                <th className="px-3 py-4.5">Amount</th>
                <th className="px-3 py-4.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, idx) => (
                <tr
                  key={idx}
                  onClick={() => navigate(`/order/${order.id}`, { state: order })}
                  className="hover:bg-gray-50 hover:cursor-pointer"
                >
                  <td className="px-3 py-4.5">{order.id}</td>
                  <td className="px-3 py-4.5">{order.date}</td>
                  <td className="px-3 py-4.5">{order.customer}</td>
                  <td className="px-3 py-4.5">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${orderTypeColor[order.type]}`}>
                      <span className="w-2 h-2 rounded-full bg-current"></span>
                      {order.type}
                    </span>
                  </td>
                  <td className="px-3 py-4.5">{order.address}</td>
                  <td className="px-3 py-4.5">{order.qty}</td>
                  <td className="px-3 py-4.5 text-[#ff6a00] font-medium">{order.amount}</td>
                  <td className="px-3 py-4.5">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`}>{order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden space-y-4 mt-4">
          {filteredOrders.map((order, idx) => (
            <div key={idx} className="rounded-xl p-4 shadow-xl">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-[#ff6a00]">{order.id}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-500">{order.date}</p>
              <p className="text-sm font-medium">Customer: {order.customer}</p>
              <p className="text-sm font-medium">
                Type: <span className={`${orderTypeColor[order.type]} px-2 py-0.5 rounded-full`}>{order.type}</span>
              </p>
              <p className="text-sm">Address: {order.address}</p>
              <p className="text-sm">Qty: {order.qty}</p>
              <p className="text-sm text-[#ff6a00] font-semibold">Amount: {order.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default New_Orders;

