import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Deliverys = () => {
  const navigate = useNavigate();

  const [selectedTab, setSelectedTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRange, setSelectedRange] = useState("This Week");
  const [fromDate, setFromDate] = useState(""); // 📅 From Date
  const [toDate, setToDate] = useState("");     // 📅 To Date

  const tabs = ["All", "Online", "Takeaway", "Completed"];

  const orderData = [
    {
      id: "ORD2001",
      date: "2025-08-01 11:00 AM",
      customer: "Arjun Mehta",
      type: "Online",
      address: "12 Fashion Street, Mumbai",
      items: 3,
      total: "₹2,499",
      status: "Completed",
    },
    {
      id: "ORD2002",
      date: "2025-08-04 03:30 PM",
      customer: "Sana Iqbal",
      type: "Takeaway",
      address: "-",
      items: 1,
      total: "₹899",
      status: "Completed",
    },
    {
      id: "ORD2003",
      date: "2025-07-31 10:45 AM",
      customer: "Ravi Kumar",
      type: "Online",
      address: "45 MG Road, Delhi",
      items: 2,
      total: "₹1,799",
      status: "Completed",
    },
    {
      id: "ORD2004",
      date: "2025-07-30 01:15 PM",
      customer: "Priya Nair",
      type: "Takeaway",
      address: "-",
      items: 4,
      total: "₹3,599",
      status: "Completed",
    },
    {
      id: "ORD2005",
      date: "2025-07-29 06:00 PM",
      customer: "Karan Singh",
      type: "Online",
      address: "23 Residency Road, Bengaluru",
      items: 2,
      total: "₹2,199",
      status: "Completed",
    },
  ];

  const statusColor = {
    Completed: "bg-[#4ade80] text-white",
  };

  const orderTypeColor = {
    Takeaway: "text-[#fbc275] bg-[#fbc275]/20",
    Online: "text-[#1f2937] bg-[#1f2937]/10",
  };

  // 🔍 Filter orders
  const filteredOrders = orderData.filter((order) => {
    const matchesTab =
      selectedTab === "All" ||
      order.status === selectedTab ||
      order.type === selectedTab;

    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address.toLowerCase().includes(searchQuery.toLowerCase());

    const orderDate = new Date(order.date);

    const matchesDate =
      (!fromDate || orderDate >= new Date(fromDate)) &&
      (!toDate || orderDate <= new Date(toDate + "T23:59:59")); // Include end of day

    return matchesTab && matchesSearch && matchesDate;
  });

  return (
    <div className="min-h-screen">
      <div className="p-4 bg-white min-h-screen">
        {/* 🔘 Tabs, Search & Filters */}
        <div className="mb-4 flex flex-wrap gap-3 justify-between items-center">
          {/* Tabs */}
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

          {/* Search + Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <input
              type="text"
              placeholder="Search order ID, customer, etc"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm w-30 sm:w-72"
            />
            <select
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm"
            >
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
            </select>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm"
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm"
            />
          </div>
        </div>

        {/* 📦 Orders Table */}
        <div className="overflow-x-auto rounded-xl">
          <table className="min-w-[640px] w-full text-sm">
            <thead className="bg-bgcolor">
              <tr>
                <th className="px-3 py-4 text-left">Order ID</th>
                <th className="px-3 py-4 text-left">Date</th>
                <th className="px-3 py-4 text-left">Customer</th>
                <th className="px-3 py-4 text-left">Type</th>
                <th className="px-3 py-4 text-left">Address</th>
                <th className="px-3 py-4 text-left">Items</th>
                <th className="px-3 py-4 text-left">Total</th>
                <th className="px-3 py-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, idx) => (
                  <tr
                    key={idx}
                    onClick={() =>
                      navigate(`/order/${order.id}`, { state: order })
                    }
                    className="hover:bg-gray-50 hover:cursor-pointer"
                  >
                    <td className="px-3 py-4">{order.id}</td>
                    <td className="px-3 py-4">{order.date}</td>
                    <td className="px-3 py-4">{order.customer}</td>
                    <td className="px-3 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${orderTypeColor[order.type]}`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current"></span>
                        {order.type}
                      </span>
                    </td>
                    <td className="px-3 py-4">{order.address}</td>
                    <td className="px-3 py-4">{order.items}</td>
                    <td className="px-3 py-4 text-[#ff6a00] font-semibold">
                      {order.total}
                    </td>
                    <td className="px-3 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-6 text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (Static for now) */}
        <div className="mt-4 sm:flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-2 mb-5 sm:mb-0">
            Showing
            <select className="border rounded px-2 py-1">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            out of {orderData.length}
          </div>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 border rounded text-gray-400">‹</button>
            <button className="px-3 py-1 rounded bg-[#ff6a00] text-white">1</button>
            <button className="px-3 py-1 border rounded">2</button>
            <button className="px-3 py-1 border rounded">3</button>
            <span className="px-2">...</span>
            <button className="px-3 py-1 border rounded">16</button>
            <button className="px-2 py-1 border rounded text-gray-400">›</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deliverys;
