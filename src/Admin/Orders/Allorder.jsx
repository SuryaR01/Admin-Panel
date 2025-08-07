// import React, { useState, useRef, useEffect } from "react";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
// } from "chart.js";
// import { Line, Doughnut } from "react-chartjs-2";
// import { LuCircleDashed } from "react-icons/lu";
// import { SiTicktick } from "react-icons/si";
// import { TbMessageCancel } from "react-icons/tb";
// import { FaShoppingCart, FaUsers } from "react-icons/fa";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import { useNavigate } from "react-router-dom";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement
// );

// const AllOrder = () => {
//   const navigate = useNavigate();
//   const [selectedTab, setSelectedTab] = useState("Today");
//   const [searchQuery, setSearchQuery] = useState("");
//   const tabs = ["Today", "This Week", "This Month"];

//   const summaryData = [
//     { title: "Total Orders", value: 1200, icon: <FaShoppingCart className="text-blue-600 h-7 w-7" /> },
//     { title: "Revenue", value: "₹2,45,000", icon: <RiMoneyDollarCircleLine className="text-green-600 h-7 w-7" /> },
//     { title: "On Process", value: 90, icon: <LuCircleDashed className="text-yellow-500 h-7 w-7" /> },
//     { title: "Completed Orders", value: 1030, icon: <SiTicktick className="text-green-500 h-7 w-7" /> },
//     { title: "Canceled Orders", value: 80, icon: <TbMessageCancel className="text-red-500 h-7 w-7" /> },
//     { title: "Total Customers", value: 1500, icon: <FaUsers className="text-purple-600 h-7 w-7" /> },
//   ];

//   const lineChartData = {
//     labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
//     datasets: [
//       {
//         label: "Orders",
//         data: [120, 150, 180, 220, 170, 250, 300],
//         fill: true,
//         backgroundColor: "rgba(255,106,0,0.1)",
//         borderColor: "#ff6a00",
//         tension: 0.4,
//         pointBackgroundColor: "#fff",
//         pointBorderColor: "#ff6a00",
//         pointHoverRadius: 6,
//         pointRadius: 3,
//       },
//     ],
//   };

//   const doughnutData = {
//     labels: ["In Store", "Online", "Resellers"],
//     datasets: [
//       {
//         label: "Sales Channels",
//         data: [45, 90, 30],
//         backgroundColor: ["#ff6a00", "#fbc275", "#4b5563"],
//         cutout: "70%",
//       },
//     ],
//   };

//   const orderData = [
//     { id: "CLTH1001", date: "2035-10-22 11:20 AM", customer: "Aarav Sharma", type: "Online", address: "221B Baker Street", qty: 2, amount: "₹1,800", status: "Completed" },
//     { id: "CLTH1002", date: "2035-10-23 02:40 PM", customer: "Meera Patel", type: "Retail Store", address: "-", qty: 3, amount: "₹2,200", status: "In Production" },
//     { id: "CLTH1003", date: "2035-10-24 10:15 AM", customer: "Kabir Khan", type: "Online", address: "405 MG Road", qty: 1, amount: "₹1,200", status: "Returned" },
//     { id: "CLTH1004", date: "2035-10-25 04:10 PM", customer: "Sana Verma", type: "Wholesale", address: "Hillview Industrial Area", qty: 10, amount: "₹8,500", status: "Completed" },
//     { id: "CLTH1005", date: "2035-10-26 09:00 AM", customer: "Devansh Joshi", type: "Online", address: "Sector 21 Noida", qty: 2, amount: "₹2,000", status: "In Production" },
//   ];

//   const statusColor = {
//     Completed: "bg-[#ff6a00]/90 text-white",
//     "In Production": "bg-[#fbc275]/70 text-[#9a5c00]",
//     Returned: "bg-[#1f2937] text-white",
//   };

//   const orderTypeColor = {
//     "Retail Store": "text-[#ff6a00] bg-[#ff6a00]/10",
//     Wholesale: "text-[#fbc275] bg-[#fbc275]/20",
//     Online: "text-[#1f2937] bg-[#1f2937]/10",
//   };

//   const [filterOption, setFilterOption] = useState("This Week");
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);
//   const dropdownRef = useRef();

//   const handleClickOutside = (event) => {
//     if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//       setShowFilterDropdown(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // ✅ Filter logic with search
//   const filteredOrders = orderData.filter((order) => {
//     const search = searchQuery.toLowerCase();
//     return (
//       order.id.toLowerCase().includes(search) ||
//       order.customer.toLowerCase().includes(search) ||
//       order.status.toLowerCase().includes(search) ||
//       order.type.toLowerCase().includes(search)
//     );
//   });

//   return (
//     <div className="p-1 min-h-screen">
//       <div className="flex flex-col lg:flex-row gap-6 mb-3 ">
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full lg:max-w-md">
//           {summaryData.map((item, idx) => (
//             <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded shadow-md">
//               <div className="p-3 bg-gray-100 rounded-full">{item.icon}</div>
//               <div>
//                 <h4 className="text-sm text-gray-500">{item.title}</h4>
//                 <p className="text-lg font-semibold">{item.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
//           <div className="bg-white rounded-xl p-5 shadow-sm md:col-span-2 w-full min-h-[330px] h-auto relative">
//             <div className="flex justify-between mb-3">
//               <h3 className="text-lg font-semibold">Orders Overview</h3>
//               <span className="text-sm text-gray-500">This Week</span>
//             </div>
//             <div className="h-[250px] relative">
//               <Line
//                 data={lineChartData}
//                 options={{
//                   responsive: true,
//                   maintainAspectRatio: false,
//                   plugins: {
//                     legend: {
//                       display: false,
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-5 shadow-sm w-full">
//             <div className="flex justify-between mb-3">
//               <h3 className="text-lg font-semibold">Order Types</h3>
//               <span className="text-sm text-gray-500">Today</span>
//             </div>
//             <div className="items-center mb-1">
//               <div className="relative h-30 w-30 sm:h-40 sm:w-40 mx-auto">
//                 <Doughnut
//                   data={doughnutData}
//                   options={{
//                     plugins: { legend: { display: false } },
//                     responsive: true,
//                   }}
//                 />
//                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-[10px] md:text-sm">
//                   Total Order <br />
//                   <span className=" text-sm sm:text-xl font-bold">200</span>
//                 </div>
//               </div>

//               <div className="ml-3 space-y-2 text-sm">
//                 <div className="flex items-center gap-2">
//                   <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff6a00]"></span>
//                   <span className="text-gray-700 font-medium">Casual Wear</span>
//                   <span className="ml-auto font-bold">85</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#fbc275]"></span>
//                   <span className="text-gray-700 font-medium">Formal Wear</span>
//                   <span className="ml-auto font-bold">60</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1f2937]"></span>
//                   <span className="text-gray-700 font-medium">Ethnic Wear</span>
//                   <span className="ml-auto font-bold">45</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
//                   <span className="text-gray-700 font-medium">Party Wear</span>
//                   <span className="ml-auto font-bold">50</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl p-3 mt-10 shadow-sm">
//         <div className="mb-4 flex flex-col sm:flex-row mt-5 sm:items-center sm:justify-between gap-3">
//           <div className="flex flex-wrap gap-2">
//             {tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setSelectedTab(tab)}
//                 className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedTab === tab
//                   ? "bg-[#ff6a00] text-white"
//                   : "bg-[#ffe3d1] text-[#ff6a00] hover:bg-[#ffd4b3]"
//                   }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap relative">
//             <input
//               type="text"
//               placeholder="Search order ID, customer, etc"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-[#ff6a00]"
//             />

//             <div className="relative" ref={dropdownRef}>
//               <button
//                 onClick={() => setShowFilterDropdown(!showFilterDropdown)}
//                 className="text-sm text-gray-500 px-3 py-1.5 border border-gray-300 rounded-lg hover:text-black"
//               >
//                 {filterOption} ▼
//               </button>

//               {showFilterDropdown && (
//                 <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 rounded shadow z-10">
//                   {["Today", "This Week", "This Month"].map((option) => (
//                     <div
//                       key={option}
//                       onClick={() => {
//                         setFilterOption(option);
//                         setShowFilterDropdown(false);
//                       }}
//                       className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
//                     >
//                       {option}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="overflow-x-auto mt-10 rounded-xl">
//           <table className="min-w-[640px] w-full text-sm">
//             <thead className="bg-bgcolor">
//               <tr>
//                 <th className="px-3 py-4.5">Order ID</th>
//                 <th className="px-3 py-4.5">Date</th>
//                 <th className="px-3 py-4.5">Customer</th>
//                 <th className="px-3 py-4.5">Order Type</th>
//                 <th className="px-3 py-4.5">Address</th>
//                 <th className="px-3 py-4.5">Qty</th>
//                 <th className="px-3 py-4.5">Amount</th>
//                 <th className="px-3 py-4.5">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredOrders.map((order, idx) => (
//                 <tr key={idx} onClick={() => navigate(`/order/${order.id}`, { state: order })} className=" hover:bg-gray-50 hover:cursor-pointer">
//                   <td className="px-3 py-4.5">{order.id}</td>
//                   <td className="px-3 py-4.5">{order.date}</td>
//                   <td className="px-3 py-4.5">{order.customer}</td>
//                   <td className="px-3 py-4.5">
//                     <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${orderTypeColor[order.type]}`}>
//                       <span className="w-2 h-2 rounded-full bg-current"></span>
//                       {order.type}
//                     </span>
//                   </td>
//                   <td className="px-3 py-4.5">{order.address}</td>
//                   <td className="px-3 py-4.5">{order.qty}</td>
//                   <td className="px-3 py-4.5 text-[#ff6a00] font-medium">{order.amount}</td>
//                   <td className="px-3 py-4.5">
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`}>{order.status}</span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination UI remains unchanged */}
//         <div className="mt-4 sm:flex justify-between items-center text-sm text-gray-500">
//           <div className="flex items-center gap-2 mb-5 sm:mb-0">
//             Showing
//             <select className="border rounded px-2 py-1">
//               <option>10</option>
//               <option>25</option>
//               <option>50</option>
//             </select>
//             out of 312
//           </div>
//           <div className="flex items-center gap-1">
//             <button className="px-2 py-1 border rounded text-gray-400">‹</button>
//             <button className="px-3 py-1 rounded bg-[#ff6a00] text-white">1</button>
//             <button className="px-3 py-1 border rounded">2</button>
//             <button className="px-3 py-1 border rounded">3</button>
//             <span className="px-2">...</span>
//             <button className="px-3 py-1 border rounded">16</button>
//             <button className="px-2 py-1 border rounded text-gray-400">›</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AllOrder;


import React, { useState, useRef, useEffect } from "react";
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
import { LuCircleDashed } from "react-icons/lu";
import { SiTicktick } from "react-icons/si";
import { TbMessageCancel } from "react-icons/tb";
import { FaShoppingCart, FaUsers } from "react-icons/fa";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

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

const AllOrder = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("Today");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrderType, setSelectedOrderType] = useState("All");
  const tabs = ["Today", "This Week", "This Month"];

  const summaryData = [
    { title: "Total Orders", value: 1200, icon: <FaShoppingCart className="text-blue-600 h-7 w-7" /> },
    { title: "Revenue", value: "₹2,45,000", icon: <RiMoneyDollarCircleLine className="text-green-600 h-7 w-7" /> },
    { title: "On Process", value: 90, icon: <LuCircleDashed className="text-yellow-500 h-7 w-7" /> },
    { title: "Completed Orders", value: 1030, icon: <SiTicktick className="text-green-500 h-7 w-7" /> },
    { title: "Canceled Orders", value: 80, icon: <TbMessageCancel className="text-red-500 h-7 w-7" /> },
    { title: "Total Customers", value: 1500, icon: <FaUsers className="text-purple-600 h-7 w-7" /> },
  ];

  const lineChartData = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Orders",
        data: [120, 150, 180, 220, 170, 250, 300],
        fill: true,
        backgroundColor: "rgba(255,106,0,0.1)",
        borderColor: "#ff6a00",
        tension: 0.4,
        pointBackgroundColor: "#fff",
        pointBorderColor: "#ff6a00",
        pointHoverRadius: 6,
        pointRadius: 3,
      },
    ],
  };

  const doughnutData = {
    labels: ["In Store", "Online", "Resellers"],
    datasets: [
      {
        label: "Sales Channels",
        data: [45, 90, 30],
        backgroundColor: ["#ff6a00", "#fbc275", "#4b5563"],
        cutout: "70%",
      },
    ],
  };

  const orderData = [
    { id: "CLTH1001", date: "2035-10-22 11:20 AM", customer: "Aarav Sharma", type: "Online", address: "221B Baker Street", qty: 2, amount: "₹1,800", status: "Completed" },
    { id: "CLTH1002", date: "2035-10-23 02:40 PM", customer: "Meera Patel", type: "Retail Store", address: "-", qty: 3, amount: "₹2,200", status: "In Production" },
    { id: "CLTH1003", date: "2035-10-24 10:15 AM", customer: "Kabir Khan", type: "Online", address: "405 MG Road", qty: 1, amount: "₹1,200", status: "Returned" },
    { id: "CLTH1004", date: "2035-10-25 04:10 PM", customer: "Sana Verma", type: "Wholesale", address: "Hillview Industrial Area", qty: 10, amount: "₹8,500", status: "Completed" },
    { id: "CLTH1005", date: "2035-10-26 09:00 AM", customer: "Devansh Joshi", type: "Online", address: "Sector 21 Noida", qty: 2, amount: "₹2,000", status: "In Production" },
  ];

  const statusColor = {
    Completed: "bg-[#ff6a00]/90 text-white",
    "In Production": "bg-[#fbc275]/70 text-[#9a5c00]",
    Returned: "bg-[#1f2937] text-white",
  };

  const orderTypeColor = {
    "Retail Store": "text-[#ff6a00] bg-[#ff6a00]/10",
    Wholesale: "text-[#fbc275] bg-[#fbc275]/20",
    Online: "text-[#1f2937] bg-[#1f2937]/10",
  };

  const [filterOption, setFilterOption] = useState("This Week");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const dropdownRef = useRef();

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowFilterDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Filter logic with search and order type
  const filteredOrders = orderData.filter((order) => {
    const search = searchQuery.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.status.toLowerCase().includes(search) ||
      order.type.toLowerCase().includes(search);

    const matchesOrderType =
      selectedOrderType === "All" || order.type === selectedOrderType;

    return matchesSearch && matchesOrderType;
  });

  return (
    <div className="p-1 min-h-screen flex flex-col lg:flex-row gap-6">


      {/* Right Content */}
      <div className="flex-1">
        <div className="flex flex-col lg:flex-row gap-6 mb-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full lg:max-w-md">
            {summaryData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded shadow-md">
                <div className="p-3 bg-gray-100 rounded-full">{item.icon}</div>
                <div>
                  <h4 className="text-sm text-gray-500">{item.title}</h4>
                  <p className="text-lg font-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
            <div className="bg-white rounded-xl p-5 shadow-sm md:col-span-2 w-full min-h-[330px] h-auto relative">
              <div className="flex justify-between mb-3">
                <h3 className="text-lg font-semibold">Orders Overview</h3>
                <span className="text-sm text-gray-500">This Week</span>
              </div>
              <div className="h-[250px] relative">
                <Line
                  data={lineChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                  }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm w-full">
              <div className="flex justify-between mb-3">
                <h3 className="text-lg font-semibold">Order Types</h3>
                <span className="text-sm text-gray-500">Today</span>
              </div>
              <div className="items-center mb-1">
                <div className="relative h-30 w-30 sm:h-40 sm:w-40 mx-auto">
                  <Doughnut
                    data={doughnutData}
                    options={{
                      plugins: { legend: { display: false } },
                      responsive: true,
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-[10px] md:text-sm">
                    Total Order <br />
                    <span className=" text-sm sm:text-xl font-bold">200</span>
                  </div>
                </div>

                <div className="ml-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff6a00]"></span>
                    <span className="text-gray-700 font-medium">Casual Wear</span>
                    <span className="ml-auto font-bold">85</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#fbc275]"></span>
                    <span className="text-gray-700 font-medium">Formal Wear</span>
                    <span className="ml-auto font-bold">60</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1f2937]"></span>
                    <span className="text-gray-700 font-medium">Ethnic Wear</span>
                    <span className="ml-auto font-bold">45</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                    <span className="text-gray-700 font-medium">Party Wear</span>
                    <span className="ml-auto font-bold">50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 mt-10 shadow">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-5">
            {/* Order Type Filter - Left Section */}
            <div className="w-full sm:w-fit flex sm:flex-nowrap flex-wrap gap-2">
              {["All", "Online", "Wholesale", "Retail Store"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedOrderType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${selectedOrderType === type
                      ? "bg-[#ff6a00] text-white"
                      : "bg-white text-gray-900 border hover:bg-gray-100"
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Search + Filter Dropdown - Right Section */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap relative">
              {/* Search Input */}
              <input
                type="text"
                placeholder="Search order ID, customer, etc"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg text-sm w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-[#ff6a00]"
              />

              {/* Filter Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                  className="text-sm text-gray-600 px-4 py-2 border border-gray-300 rounded-lg hover:text-black bg-white"
                >
                  {filterOption} ▼
                </button>

                {showFilterDropdown && (
                  <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 rounded shadow z-10">
                    {["Today", "This Week", "This Month"].map((option) => (
                      <div
                        key={option}
                        onClick={() => {
                          setFilterOption(option);
                          setShowFilterDropdown(false);
                        }}
                        className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>


          <div className="overflow-x-auto mt-10 rounded-xl">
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
                  <tr key={idx} onClick={() => navigate(`/order/${order.id}`, { state: order })} className=" hover:bg-gray-50 hover:cursor-pointer">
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

          {/* Pagination UI */}
          <div className="mt-4 sm:flex justify-between items-center text-sm text-gray-500">
            <div className="flex items-center gap-2 mb-5 sm:mb-0">
              Showing
              <select className="border rounded px-2 py-1">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>
              out of 312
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
    </div>
  );
};

export default AllOrder;

