import React, { useState } from "react";
import {
  FaHome,
  FaListAlt,
  FaBoxOpen,
  FaUser,
  FaWallet,
  FaStar,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronUp,
  FaFileInvoice,
  FaPlus,
  FaBoxes,
  FaClipboardList,
  FaCheckCircle,
  FaTimesCircle,
  FaUsers,
  FaUserPlus,
  FaIndustry,
  FaCommentDots,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

import { RiWallet3Fill } from "react-icons/ri";


const SidebarSection = ({ title, icon, items }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
       <button
        onClick={() => setOpen(!open)}
        className="flex items-center w-full p-3 cursor-pointer text-gray font-bold rounded hover:bg-bgcolor transition duration-300"
      >
        <span className="text-lg mr-3">{icon}</span>
        <span className="flex-1 text-left">{title}</span>
        <span>{open ? <FaChevronUp /> : <FaChevronDown />}</span>
      </button>

      {open && (
        <ul className="pl-10 text-sm  space-y-2 mt-2">
          {items.map((item, idx) => (
            <li key={idx}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2 font-bold rounded transition duration-200 ${isActive
                    ? "bg-bgcolor text-gray font-bold "
                    : "text-textcolor hover:bg-bgcolor hover:text-textcolor"
                  }`
                }
              >
                <span>{item.icon}</span>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Sidebar = () => {
  return (
    <aside className="bg-white text-gray font-bold w-64 min-h-screen pb-[40%] h-[100vh] overflow-y-auto p-4">
      <nav className="space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded hover:bg-bgcolor transition ${isActive ? "bg-bgcolor" : ""
            }`
          }
        >
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <SidebarSection
          title="Orders"
          icon={<FaListAlt />}
          items={[
            { name: "New Orders", path: "/newOrders", icon: <FaClipboardList /> },
            { name: "All Orders", path: "/allOrders", icon: <FaListAlt /> },
            { name: "Delivered", path: "/deliveryOrder", icon: <FaCheckCircle /> },
            { name: "Cancelled", path: "/cancleOrders", icon: <FaTimesCircle /> },
          ]}
        />

        <SidebarSection
          title="Products"
          icon={<FaBoxOpen />}
          items={[
            { name: "All Products", path: "/allmenus", icon: <FaBoxes /> },
            { name: "Add New Products", path: "/addproducts", icon: <FaPlus /> },
            { name: "Add Product Stock", path: "/stocks", icon: <FaWallet /> },
            { name: "Stock Details", path: "/stockDetails", icon: <FaChartBar /> },
          ]}
        />

        <SidebarSection
          title="Users"
          icon={<FaUser />}
          items={[
            { name: "New Users", path: "/newusers", icon: <FaUserPlus /> },
            { name: "All Users", path: "/allusers", icon: <FaUsers /> },
            { name: "Manufacturer Users", path: "/manufactures", icon: <FaIndustry /> },
          ]}
        />

        <SidebarSection
          title="Reviews"
          icon={<FaStar />}
          items={[
            { name: "Product Reviews", path: "/reviews", icon: <FaCommentDots /> },
          ]}
        />

        
         <NavLink
                  to="/wallet"
                   className={({ isActive }) =>
                    `flex items-center gap-3 p-3 rounded font-bold hover:bg-bgcolor transition ${
                      isActive ? "bg-bgcolor text-gray" : ""
                    }`
                  }
                >
                  <RiWallet3Fill />
                  <span>Wallet</span>
                </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-3 text-gray transition rounded ${isActive
              ? "bg-bgcolor text-gray font-bold"
              : "text-gray-800 hover:bg-bgcolor"
            }`
          }
        >
          <FaCog className="text-base" />
          <span>Settings</span>
        </NavLink>

         <NavLink
                  to="/logout"
                  className="flex items-center gap-3 p-3 font-bold rounded hover:bg-red-100 transition text-red-500"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
