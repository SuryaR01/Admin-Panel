
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Deliverys = () => {
  const navigate = useNavigate();

  const orderData = [
    { id: "ORD1024", date: "2035-10-26 12:47 AM", customer: "Bob Smith", type: "Takeaway", address: "-", qty: 2, amount: "₹2,400", status: "Completed" },
    { id: "ORD1027", date: "2035-10-26 03:47 PM", customer: "Eve Carter", type: "Online", address: "123 Elm Street", qty: 1, amount: "₹1,500", status: "Completed" },
    { id: "ORD1028", date: "2035-10-22 11:47 AM", customer: "Frank Miller", type: "Online", address: "456 Pine Avenue", qty: 4, amount: "₹3,500", status: "Completed" },
    { id: "ORD1029", date: "2035-10-27 09:47 AM", customer: "Grace Lee", type: "Takeaway", address: "-", qty: 2, amount: "₹2,200", status: "Completed" },
    { id: "ORD1031", date: "2035-10-21 05:47 PM", customer: "Ivan Tucker", type: "Online", address: "789 Oak Lane", qty: 5, amount: "₹6,000", status: "Completed" },
    { id: "ORD1032", date: "2035-10-25 02:47 PM", customer: "Jessica Fox", type: "Online", address: "321 Maple Road", qty: 2, amount: "₹2,500", status: "On Process" },
  ];

  const statusColor = {
    Completed: "bg-[#d8f5e2] text-[#2f855a]",
    "On Process": "bg-[#fff4d1] text-[#b7791f]",
    Cancelled: "bg-[#fce2e2] text-[#c53030]",
  };

  const orderTypeColor = {
    Takeaway: "text-[#f7c59f] bg-[#fef3e7]",
    Online: "text-[#7f9cf5] bg-[#ebf4ff]",
  };

  const [filter, setFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const parseDate = (dateStr) => new Date(dateStr);

  const filterOrders = () => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return orderData.filter((order) => {
      const orderDate = parseDate(order.date);
      switch (filter) {
        case "Today":
          return orderDate.toDateString() === new Date().toDateString();
        case "This Week":
          return orderDate >= startOfWeek;
        case "This Month":
          return orderDate >= startOfMonth;
        case "Custom":
          return (
            (!fromDate || orderDate >= new Date(fromDate)) &&
            (!toDate || orderDate <= new Date(toDate))
          );
        default:
          return true;
      }
    });
  };

  const searchedAndFilteredOrders = filterOrders()
    .filter((order) => order.type === "Online" || order.type === "Takeaway")
    .filter((order) => {
      const query = searchQuery.toLowerCase();
      return (
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.address.toLowerCase().includes(query)
      );
    });

  return (
    <div className="p-6 min-h-screen">
     

      {/* Filters */}
    <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-6">
  {/* Left: Filter Options */}
  <div className="flex flex-wrap gap-4 items-end">
    <div>
      <label className="block text-sm">Filter By</label>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border px-4 py-2 rounded shadow-sm"
      >
        <option value="All">All</option>
        <option value="Today">Today</option>
        <option value="This Week">This Week</option>
        <option value="This Month">This Month</option>
        <option value="Custom">Custom Range</option>
      </select>
    </div>

    {filter === "Custom" && (
      <>
        <div>
          <label className="block text-sm">From Date</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border px-3 py-2 rounded shadow-sm"
          />
        </div>
        <div>
          <label className="block text-sm">To Date</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border px-3 py-2 rounded shadow-sm"
          />
        </div>
      </>
    )}
  </div>

  {/* Right: Search Box */}
  <div className="w-full lg:w-auto">
    <label className="block text-sm">Search</label>
    <input
      type="text"
      placeholder="Search by customer, ID or address..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="border px-4 py-2 rounded shadow-sm w-full lg:w-80"
    />
  </div>
</div>


      {/* Orders Table */}
      <div className="overflow-x-auto rounded-xl shadow">
        <table className="min-w-[640px] w-full text-sm bg-white rounded-xl">
          <thead className="bg-[#ffe3d1] text-left">
            <tr>
              <th className="px-4 py-5">Order ID</th>
              <th className="px-4 py-5">Date</th>
              <th className="px-4 py-5">Customer</th>
              <th className="px-4 py-5">Type</th>
              <th className="px-4 py-5">Address</th>
              <th className="px-4 py-5">Qty</th>
              <th className="px-4 py-5">Amount</th>
              <th className="px-4 py-5">Status</th>
            </tr>
          </thead>
          <tbody>
            {searchedAndFilteredOrders.length > 0 ? (
              searchedAndFilteredOrders.map((order, idx) => (
                <tr
                  key={idx}
                  onClick={() =>
                    navigate(`/order/${order.id}`, { state: order })
                  }
                  className="hover:bg-bodycolor cursor-pointer transition"
                >
                  <td className="px-4 py-5">{order.id}</td>
                  <td className="px-4 py-5">{order.date}</td>
                  <td className="px-4 py-5">{order.customer}</td>
                  <td className="px-4 py-5">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${orderTypeColor[order.type]}`}
                    >
                      <span className="w-2 h-2 rounded-full bg-current"></span>
                      {order.type}
                    </span>
                  </td>
                  <td className="px-4 py-5">{order.address}</td>
                  <td className="px-4 py-5">{order.qty}</td>
                  <td className="px-4 py-5 font-semibold text-[#ff6a00]">
                    {order.amount}
                  </td>
                  <td className="px-4 py-5">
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
                <td colSpan="8" className="text-center py-6 text-gray-400">
                  No matching orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Deliverys;
