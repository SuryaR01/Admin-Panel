import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
dayjs.extend(isBetween);

const dummyOrders = [
  {
    id: "ORD001",
    customer: "John Doe",
    type: "Online",
    totalAmount: 450,
    status: "Canceled",
    cancelReason: "Changed mind after placing the order.",
    cancelledAt: "2025-08-03",
  },
  {
    id: "ORD002",
    customer: "Jane Smith",
    type: "Takeaway",
    totalAmount: 320,
    status: "Completed",
    cancelledAt: null,
  },
  {
    id: "ORD003",
    customer: "Arun Kumar",
    type: "Dine-In",
    totalAmount: 600,
    status: "Canceled",
    cancelReason: "Long wait time for confirmation.",
    cancelledAt: "2025-08-01",
  },
  {
    id: "ORD004",
    customer: "Divya Raj",
    type: "Online",
    totalAmount: 280,
    status: "On Process",
    cancelledAt: null,
  },
  {
    id: "ORD005",
    customer: "Sneha Sharma",
    type: "Online",
    totalAmount: 510,
    status: "Canceled",
    cancelReason: "Order placed by mistake.",
    cancelledAt: "2025-07-29",
  },
];

const CancelOrders = () => {
  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    filterOrders();
  }, [filter, customFrom, customTo, searchTerm]);

  const filterOrders = () => {
    const today = dayjs();
    let filtered = dummyOrders.filter((o) => o.status === "Canceled");

    if (filter === "Today") {
      filtered = filtered.filter((order) =>
        dayjs(order.cancelledAt).isSame(today, "day")
      );
    } else if (filter === "This Week") {
      const start = today.startOf("week");
      const end = today.endOf("week");
      filtered = filtered.filter((order) =>
        dayjs(order.cancelledAt).isBetween(start, end, null, "[]")
      );
    } else if (filter === "This Month") {
      const start = today.startOf("month");
      const end = today.endOf("month");
      filtered = filtered.filter((order) =>
        dayjs(order.cancelledAt).isBetween(start, end, null, "[]")
      );
    } else if (filter === "Custom Range" && customFrom && customTo) {
      const from = dayjs(customFrom);
      const to = dayjs(customTo);
      filtered = filtered.filter((order) =>
        dayjs(order.cancelledAt).isBetween(from, to, null, "[]")
      );
    }

    // Apply search
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (order) =>
          order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setOrders(filtered);
  };

  const toggleReason = (id) => {
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* <div className="mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="text-xl text-red-400">Cancelled Orders</div>
      </div> */}
    <div className="mb-6">
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Filter & Search Cancelled Orders
  </label>

  <div className="flex flex-col lg:flex-row justify-between gap-4 items-start lg:items-end">
    {/* Left Side: Filter Options */}
    <div className="flex flex-wrap items-end gap-4">
      <select
        className="border rounded px-3 py-2 text-sm"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Today</option>
        <option>This Week</option>
        <option>This Month</option>
        <option>Custom Range</option>
      </select>

      {filter === "Custom Range" && (
        <div className="flex gap-2 items-center text-sm">
          <input
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
            className="border rounded px-2 py-2.5"
          />
          to
          <input
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
            className="border rounded px-2 py-2.5"
          />
        </div>
      )}
    </div>

    {/* Right Side: Search Box */}
    <div className="w-full lg:w-auto">
      <input
        type="text"
        placeholder="Search by name or order ID"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border px-3 py-2.5 rounded text-sm w-full lg:w-60"
      />
    </div>
  </div>
</div>


      {orders.length === 0 ? (
        <p className="text-gray-500">No cancelled orders found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl">
          <table className="min-w-[640px] w-full text-sm shadow-2xl bg-white">
            <thead className="bg-[#ffe3d1] text-[#6b4c3b]">
              <tr>
                <th className="py-4 px-4 text-left">Order ID</th>
                <th className="py-4 px-4 text-left">Customer</th>
                <th className="py-4 px-4 text-left">Type</th>
                 <th className="py-4 px-4 text-left ">Cancel Reason</th>
                <th className="py-4 px-4 text-left">Amount</th>
                <th className="py-4 px-4 text-left">Status</th>
                <th className="py-4 px-4 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <React.Fragment key={order.id}>
                  <tr
                    onClick={() => toggleReason(order.id)}
                    className="hover:bg-[#fef6f1] cursor-pointer transition"
                  >
                    <td className="py-4 px-4  font-medium ">
                      {order.id}
                    </td>
                    <td className="py-4 px-4">{order.customer}</td>
                    <td className="py-4 px-4">{order.type}</td>
                     <td className="py-4 px-4 text-gray-600 italic">
                     {order.cancelReason || "N/A"}
                   </td>
                    <td className="py-4 px-4">₹{order.totalAmount}</td>
                    <td className="py-4 px-4 text-red-600 font-semibold">
                      {order.status}
                    </td>
                    <td className="py-4 px-4 text-gray-500">
                      {order.cancelledAt}
                    </td>
                  </tr>

                  
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CancelOrders;