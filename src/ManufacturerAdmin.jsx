import React, { useEffect, useState, useRef } from "react";
import {
  FaBars,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { Routes, Route, Link } from "react-router-dom";
import { useLocation } from "react-router-dom";


import logo from "/d1.ico";
import Dashboard from "./ManufacturerAdmin/Dashboard";
import Sidebar from "./ManufacturerAdmin/Sidebar";
import Allorder from "./ManufacturerAdmin/Orders/Allorder";
import AllMenus from "./ManufacturerAdmin/Products/AllProducts";
import OrderDetails from "./ManufacturerAdmin/Orders/OrdersDetails";

import CancelOrders from "./ManufacturerAdmin/Orders/CanceledOrders";
import Deliverys from "./ManufacturerAdmin/Orders/Delivery";
import Reviews from "./ManufacturerAdmin/Reviews/Reviews"

import NewUsers from "./ManufacturerAdmin/Users/NewUsers";

import AddProduct from "./ManufacturerAdmin/Products/AddProducts";

import { AiOutlineStock } from "react-icons/ai";
import NewOrders from "./ManufacturerAdmin/Orders/NewOrders";
import AddStock from "./ManufacturerAdmin/Stocks/AddStock";
import Wallet from "./ManufacturerAdmin/Wallet";
import AllUsers from "./ManufacturerAdmin/Users/AllUsers";
import ManufacturerUsers from "./ManufacturerAdmin/Users/Manufacturer Users";


import Settings from "./ManufacturerAdmin/Settings";

import ProductDetails from "./ManufacturerAdmin/Products/ProductDetails";
import StockDetails from "./Admin/Stocks/StockDetails";


const adminName = "Admin";
const adminImage = "/default-profile.png";

const ManufacturerAdmin = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [open, setOpen] = useState(false);
   const [notifications, setNotifications] = useState([
      {
        id: 1,
        type: "New Order",
        message: "Order #12345 placed successfully",
        time: "2025-08-02 14:30",
        status: "unread",
      },
      {
        id: 2,
        type: "Delivered",
        message: "Order #12344 delivered",
        time: "2025-08-02 13:10",
        status: "read",
      },
      {
        id: 3,
        type: "Cancelled",
        message: "Order #12343 was cancelled by customer",
        time: "2025-08-02 12:05",
        status: "unread",
      },
    ]);
  

    const profileRef = useRef();
    const sidebarRef = useRef(null);
    const bellRef = useRef();
    const stockRef = useRef();

  const location = useLocation();



useEffect(() => {
  const path = location.pathname;

  if (path.startsWith("/allOrders")) setActiveTab("All Orders");
  else if (path.startsWith("/allmenus")) setActiveTab("All Products");
  else if (path.startsWith("/addproducts")) setActiveTab("Add New Products");
  else if (path.startsWith("/deliveryOrder")) setActiveTab("Delivered");
  else if (path.startsWith("/cancleOrders")) setActiveTab("Cancelled");
  else if (path.startsWith("/newOrders")) setActiveTab("New Orders");

  else if (path.startsWith("/retailusers")) setActiveTab("Retail Users");
  else if (path.startsWith("/manufactures")) setActiveTab("Manufacturer Users");
  else if (path.startsWith("/addusers")) setActiveTab("Add Users");

  else if (path.startsWith("/stocks")) setActiveTab("Add Product Stock");
  else if (path.startsWith("/newusers")) setActiveTab("New Users");
  else if (path.startsWith("/allusers")) setActiveTab("All Users");
  else if (path.startsWith("/billings")) setActiveTab("Billing");
  else if (path.startsWith("/invoice")) setActiveTab("Invoice");
  else if (path.startsWith("/dealer")) setActiveTab("Dealers");
  else if (path.startsWith("/wallet")) setActiveTab("Wallet");
  else if (path.startsWith("/reviews")) setActiveTab("Product Reviews");
  else if (path.startsWith("/stockDetails")) setActiveTab("Stock Details");
  else if (path.startsWith("/settings")) setActiveTab("Settings");
  else if (path === "/") setActiveTab("Dashboard");
  else setActiveTab("");
}, [location]);


const [showLowStockPopup, setShowLowStockPopup] = useState(false);
  const [lowStockCount, setLowStockCount] = useState(3);
  const [lowStockList, setLowStockList] = useState([
    { name: "T-Shirt", stock: 2 },
    { name: "Jeans", stock: 1 },
    { name: "Dress", stock: 3 },
    { name: "Hoodie", stock: 4 },
  ]);

  const [activePanel, setActivePanel] = useState(null);

  // 🔐 Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        (profileRef.current && profileRef.current.contains(e.target)) ||
        (bellRef.current && bellRef.current.contains(e.target)) ||
        (stockRef.current && stockRef.current.contains(e.target))
      ) {
        return; // Clicked inside a dropdown or button
      }
      setActivePanel(null); // Close all
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <div className="flex min-h-screen ">
      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 z-50 shadow bg-white w-64 h-screen text-black transition-transform duration-300 ease-in-out ${mobileMenu ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
      >
        <div className="flex items-center shadow justify-between px-4 ">
          <img src={logo} alt="Admin Logo" className="h-20 w-auto object-contain" />
          <button
            className="md:hidden text-textcolor text-2xl"
            onClick={() => setMobileMenu(false)}
            aria-label="Close Menu"
          >
            ✕
          </button>
        </div>
        <Sidebar setActiveTab={setActiveTab} />
      </aside>

      {/* Main Layout */}
      <div className="flex-1 md:ml-64 w-full min-h-screen flex flex-col">
        {/* Header */}
           <header className="fixed top-0 shadow left-0 md:left-64 right-0 z-40 bg-white text-black flex items-center justify-between px-4 h-20 py-3">
                    {/* Left */}
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <button className="md:hidden text-2xl" onClick={() => setMobileMenu(true)}>
                        <FaBars />
                      </button>
                      <div className="flex-col">
                        <h1 className="font-bold text-md text-black whitespace-nowrap capitalize">
                          {activeTab}
                        </h1>
                        <p className="text-[13px]">Hello, Dhivakar Welcome </p>
                      </div>
                    </div>
          
                    {/* Right */}
                    <div className="flex items-center gap-4 md:gap-1 ml-auto relative" ref={profileRef}>
                      {/* 🔔 Notifications */}
                      <div className="relative" ref={bellRef}>
                        <button
                          onClick={() => setActivePanel(prev => prev === "notifications" ? null : "notifications")}
                          className="relative w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center shadow"
                        >
                          <FaBell className="text-xl" />
                          {notifications.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-white text-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                              {notifications.length}
                            </span>
                          )}
                        </button>
          
                        {activePanel === "notifications" && (
                          <div className="absolute right-0 top-12 w-[90vw] max-w-xs sm:max-w-sm bg-white shadow-xl rounded-lg z-50">
                            <ul className="max-h-80 overflow-y-auto">
                              {notifications.length === 0 ? (
                                <li className="p-4 text-gray-500 text-sm text-center">No new orders today</li>
                              ) : (
                                notifications.map((order) => (
                                  <li
                                    key={order.orderID}
                                    onClick={() => {
                                      setActiveTab("allOrders");
                                      setActivePanel(null);
                                    }}
                                    className="flex gap-3 p-4 hover:bg-gray-50 transition cursor-pointer"
                                  >
                                    <div className="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                                      📦
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-medium text-gray-800 truncate">{order.checkout?.fullname}</p>
                                      <p className="text-sm text-gray-600 truncate">Placed an order - #{order.orderID}</p>
                                      <p className="text-xs text-gray-400 mt-1">{order.time}</p>
                                    </div>
                                  </li>
                                ))
                              )}
                            </ul>
                          </div>
                        )}
                      </div>
          
                      {/* 📉 Low Stock */}
                      <div className="relative p-4 flex justify-end items-center" ref={stockRef}>
                        <div className="relative">
                          <button
                            onClick={() => setActivePanel(prev => prev === "stock" ? null : "stock")}
                            className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center shadow hover:bg-gray-700"
                          >
                            <AiOutlineStock className="text-xl" />
                            {lowStockCount > 0 && (
                              <span className="absolute -top-1 -right-1 bg-white text-yellow-600 text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                {lowStockCount}
                              </span>
                            )}
                          </button>
          
                          {activePanel === "stock" && (
                            <div className="absolute right-0 mt-2 w-72 bg-white border-gray-200 shadow-lg rounded-lg z-50">
                              <div className="p-4 relative">
                                <h2 className="text-lg font-semibold mb-3 text-yellow-600">Low Stock Items</h2>
                                {lowStockList && lowStockList.length > 0 ? (
                                  <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                    {lowStockList.map((item, idx) => (
                                      <li key={idx} className="pb-1">
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-500">Qty: {item.stock}</p>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="text-gray-500">All items are in stock.</p>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
          
                      {/* 👤 Profile */}
                      <div className="relative">
                        <button
                          onClick={() => setActivePanel(prev => prev === "profile" ? null : "profile")}
                          className="w-10 h-10 bg-gray text-white rounded-lg flex items-center justify-center shadow"
                        >
                          <span className="font-bold">{adminName.charAt(0)}</span>
                        </button>
          
                        {activePanel === "profile" && (
                          <div className="absolute right-2 top-14 w-64 bg-white text-black shadow-md rounded-lg z-50">
                            <div className="flex items-center px-4 py-3 gap-3">
                              <div>
                                <p className="font-semibold">{adminName}</p>
                                <p className="text-xs text-gray-500">Admin</p>
                              </div>
                            </div>
          
                            <Link to="/settings">
                              <button className="w-full text-left px-4 py-2 hover:bg-gray-900 text-gray-800 hover:text-white flex items-center gap-2">
                                <FaUserCircle className="text-gray-600" />
                                My Profile
                              </button>
                            </Link>
          
                            <button className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 hover:text-red-800 flex items-center gap-2">
                              <FaSignOutAlt className="text-red-600" />
                              Logout
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </header>


        {/* Main Content */}
        <main className="flex-1  mt-20 px-4 md:px-6 py-6 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/allOrders" element={<Allorder />} />
            <Route path="/order/:id" element={<OrderDetails />} />

            <Route path="/newOrders" element={<NewOrders />} />
            <Route path="/deliveryOrder" element={<Deliverys />} />
            <Route path="/cancleOrders" element={<CancelOrders />} />
            

            <Route path="/allmenus" element={<AllMenus />} />
            <Route path="/productdetails/:id" element={<ProductDetails />} />
            <Route path="/addproducts" element={<AddProduct />} />
            <Route path="/stockdetails" element={<StockDetails />} />

       
            <Route path="/reviews" element={<Reviews />} />

            <Route path="/newusers" element={<NewUsers />} />
            <Route path="/allusers" element={<AllUsers />} />
            <Route path="/manufactures" element={<ManufacturerUsers/>} />
            {/* <Route path="/retailusers" element={<RetailUsers />} /> */}
            {/* <Route path="/addusers" element={<AddUsers/>} /> */}

            <Route path="/stocks" element={<AddStock />} />


            {/* <Route path="/billings" element={<Billing />} />
            <Route path="/invoice" element={<Invoice />} /> */}
            <Route path="/wallet" element={<Wallet />} />
            {/* <Route path="/dealer" element={<Dealers />} /> */}

            <Route path="/settings" element={<Settings />} />


            <Route path="*" element={<h2 className="text-red-500">Page not found</h2>} />
          </Routes>

        
        </main>

          <footer className="text-gray text-sm py-6 shadow px-0  mt-10">
               <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                 {/* Left side */}
                 <div>
                   © {new Date().getFullYear()} <strong>Clothing Admin Panel</strong>. All rights reserved. | Built by{" "}
                   <a
                     href="https://yourcompany.com"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="underline hover:text-indigo-500 font-medium"
                   >
                     YourCompany
                   </a>
                 </div>
         
                 {/* Right side: Social icons */}
                 <div className="flex gap-4 text-lg justify-center md:justify-end">
                   <a
                     href="https://facebook.com"
                     target="_blank"
                     rel="noreferrer"
                     className="hover:text-blue-600 transition-colors"
                   >
                     <FaFacebookF />
                   </a>
                   <a
                     href="https://instagram.com"
                     target="_blank"
                     rel="noreferrer"
                     className="hover:text-pink-500 transition-colors"
                   >
                     <FaInstagram />
                   </a>
                   <a
                     href="https://twitter.com"
                     target="_blank"
                     rel="noreferrer"
                     className="hover:text-sky-400 transition-colors"
                   >
                     <FaTwitter />
                   </a>
                   <a
                     href="https://youtube.com"
                     target="_blank"
                     rel="noreferrer"
                     className="hover:text-red-500 transition-colors"
                   >
                     <FaYoutube />
                   </a>
                 </div>
               </div>
             </footer>
      </div>
    </div>
  );
};

export default ManufacturerAdmin;

