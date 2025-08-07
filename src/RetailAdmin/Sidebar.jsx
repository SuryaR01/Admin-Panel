import React, { useState } from "react";
import {
  FaHome,
  FaListAlt,
  FaHamburger,
  FaBoxOpen,
  FaUsers,
  FaUtensils,
  FaMotorcycle,
  FaTags,
  FaStar,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronUp,
  FaUserShield,
  FaFileExport,
  FaHeadset,
  FaLock,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { LuPackage } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import { BiSolidNotepad } from "react-icons/bi";
import { FaFileInvoice } from "react-icons/fa";
import { TbTruckDelivery } from "react-icons/tb";
import { MdFreeCancellation } from "react-icons/md";
import { AiFillProduct } from "react-icons/ai";
import { MdOutlineWarehouse } from "react-icons/md";
import { RiCustomerService2Fill } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";

import { FaCommentDots } from "react-icons/fa";
import { RiWallet3Fill } from "react-icons/ri";


const SidebarSection = ({ title, icon, items }) => {
  const [open, setOpen] = useState(false);



  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center w-full p-3 text-gray cursor-pointer rounded hover:bg-bgcolor transition duration-300"
      >
        <span className="text-lg mr-3">{icon}</span>
        <span className="flex-1 text-left">{title}</span>
        <span>{open ? <FaChevronUp /> : <FaChevronDown />}</span>
      </button>

      {open && (
        <ul className="pl-10 text-sm space-y-2 mt-2">
          {items.map((item, idx) => (
            <li key={idx}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  ` p-2 rounded transition font-bold duration-200 flex items-center gap-2  ${isActive
                    ? "bg-bgcolor text-textcolor font-bold"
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

const Sidebar = ({ setActiveTab }) => {

  return (
    <aside className="bg-white text-gray shadow font-bold w-64 min-h-screen pb-[40%] h-[100vh] overflow-y-auto p-4">

      <nav className="space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded hover:bg-bgcolor transition ${isActive ? "bg-bgcolor text-gray" : ""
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
            { name: "New Orders", path: "/neworders", icon: <BiSolidNotepad size={18} /> },
            { name: "All Orders", path: "/allOrders", icon: <FaFileInvoice size={18} /> },
            { name: "Delivered", path: "/deliveryOrder", icon: <TbTruckDelivery size={18} /> },
            { name: "Cancelled", path: "/cancleOrders", icon: <MdFreeCancellation size={18} /> },
          ]}
        />

        <SidebarSection
          title="Products"
          icon={<LuPackage />}
          items={[
            { name: "All Products", path: "/allmenus", icon: <AiFillProduct size={18} /> },


          ]}
        />


        <SidebarSection
          title="Customers"
          icon={<FaUser />}
          items={[
            { name: "All Customers", path: "/allcustomers", icon: <RiCustomerService2Fill size={18} /> },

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
            `flex items-center gap-3 p-3 rounded font-bold hover:bg-bgcolor transition ${isActive ? "bg-bgcolor text-gray" : ""
            }`
          }
        >
          <RiWallet3Fill />
          <span>Wallet</span>
        </NavLink>


        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-3 text-gray font-bold  transition rounded ${isActive ? "bg-bgcolor text-black font-semibold" : "text-gray-800 hover:bg-bgcolor"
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
