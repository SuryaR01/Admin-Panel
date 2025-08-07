// import React, { useState } from "react";
// import {
//   FaHome,
//   FaListAlt,
//   FaBoxOpen,
//   FaUser,
//   FaWallet,
//   FaStar,
//   FaChartBar,
//   FaCog,
//   FaSignOutAlt,
//   FaChevronDown,
//   FaChevronUp,
//   FaFileInvoice,
// } from "react-icons/fa";
// import { RiBillFill } from "react-icons/ri";
// import { NavLink } from "react-router-dom";

// const SidebarSection = ({ title, icon, items }) => {
//   const [open, setOpen] = useState(false);

//   return (
//     <div>
//       <button
//         onClick={() => setOpen(!open)}
//         className="flex items-center w-full p-3 cursor-pointer rounded hover:bg-bgcolor transition duration-300"
//       >
//         <span className="text-lg mr-3">{icon}</span>
//         <span className="flex-1 text-left">{title}</span>
//         <span>{open ? <FaChevronUp /> : <FaChevronDown />}</span>
//       </button>

//       {open && (
//         <ul className="pl-10 text-sm space-y-2 mt-2">
//           {items.map((item, idx) => (
//             <li key={idx}>
//               <NavLink
//                 to={item.path}
//                 className={({ isActive }) =>
//                   `block p-2 rounded transition font-bold duration-200 ${isActive
//                     ? "bg-bgcolor text-textcolor font-bold"
//                     : "text-textcolor hover:bg-bgcolor hover:text-textcolor"
//                   }`
//                 }
//               >
//                 {item.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// const Sidebar = () => {
//   return (
//     <aside className="bg-white text-textcolor w-64 min-h-screen pb-[40%] h-[100vh] overflow-y-auto p-4">
//       <nav className="space-y-3">
//         <NavLink
//           to="/"
//           className={({ isActive }) =>
//             `flex items-center gap-3 p-3 rounded hover:bg-bgcolor transition ${isActive ? "bg-bgcolor" : ""
//             }`
//           }
//         >
//           <FaHome />
//           <span>Dashboard</span>
//         </NavLink>

//         <SidebarSection
//           title="Orders"
//           icon={<FaListAlt />}
//           items={[
//             { name: "New Orders", path: "/newOrders" },
//             { name: "All Orders", path: "/allOrders" },
//             { name: "Delivered", path: "/deliveryOrder" },
//             { name: "Cancelled", path: "/cancleOrders" },
//           ]}
//         />

//         <SidebarSection
//           title="Products"
//           icon={<FaBoxOpen />}
//           items={[
//             { name: "All Products", path: "/allmenus" },
//             { name: "Add New Products", path: "/addproducts" },
//             { name: "Add Product Stock", path: "/stocks" },
//             { name: "Stock Details", path: "/stockDetails" },
//           ]}
//         />

//         <SidebarSection
//           title="Users"
//           icon={<FaUser />}
//           items={[
//             { name: "New Users", path: "/newusers" },
//             { name: "All Users", path: "/allusers" },
//             { name: "Retail Users", path: "/retailusers" },
//             { name: "Manufacturer Users", path: "manufactures" },
//             { name: "Add Users", path: "/addusers" },
            
//             // { name: "View Users", path: "/viewusers" },
//           ]}
//         />




//         <SidebarSection
//           title="Billing & Finance"
//           icon={<RiBillFill />}
//           items={[
//             { name: "Billing", path: "/billings" },
//             { name: "Invoice", path: "/invoice" },
//             { name: "Wallet", path: "/wallet" },
//             { name: "Dealers", path: "/dealer" },
//           ]}
//         />



//         <SidebarSection
//           title="Reviews"
//           icon={<FaStar />}
//           items={[{ name: "Product Reviews", path: "/reviews" }]}
//         />

//         <NavLink
//           to="/settings"
//           className={({ isActive }) =>
//             `flex items-center gap-3 px-4 py-2 text-textcolor transition rounded ${isActive
//               ? "bg-bgcolor text-black font-semibold"
//               : "text-gray-800 hover:bg-bgcolor"
//             }`
//           }
//         >
//           <FaCog className="text-base" />
//           <span>Settings</span>
//         </NavLink>

//         <NavLink
//           to="/logout"
//           className="flex items-center gap-3 p-3 rounded hover:bg-orange-600 transition text-red-300"
//         >
//           <FaSignOutAlt />
//           <span>Logout</span>
//         </NavLink>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

import React, { useState } from "react";
import {
  FaHome,
  FaListAlt,
  FaBoxOpen,
  FaUserFriends,
  FaWallet,
  FaStar,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronUp,
  FaFileInvoice,
  FaTruck,
  FaCheckCircle,
  FaTimesCircle,
  FaPlusCircle,
  FaBoxes,
  FaClipboardList,
  FaUserPlus,
  FaUsers,
  FaStore,
} from "react-icons/fa";
import { RiBillFill, RiUserSettingsFill } from "react-icons/ri";
import { RiWallet3Fill } from "react-icons/ri";

import {  MdReviews } from "react-icons/md";

import { NavLink } from "react-router-dom";

import { AiFillDashboard } from "react-icons/ai";

import { RiCustomerService2Fill } from "react-icons/ri";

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
        <ul className="pl-10 text-sm space-y-2 mt-2">
          {items.map((item, idx) => (
            <li key={idx}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2 rounded  transition font-bold duration-200 ${
                    isActive
                      ? "bg-bgcolor text-gray font-bold"
                      : "text-textcolor hover:bg-bgcolor hover:text-textcolor"
                  }`
                }
              >
                {item.icon && <span className="text-base ">{item.icon}</span>}
                <span>{item.name}</span>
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
    <aside className="bg-white text-gray w-64 min-h-screen pb-[40%] h-[100vh] overflow-y-auto p-4">
      <nav className="space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded font-bold hover:bg-bgcolor transition ${
              isActive ? "bg-bgcolor text-gray" : ""
            }`
          }
        >
          <AiFillDashboard  />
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
            { name: "Add New Products", path: "/addproducts", icon: <FaPlusCircle /> },
            { name: "Add Product Stock", path: "/stocks", icon: <FaClipboardList /> },
            { name: "Stock Details", path: "/stockDetails", icon: <FaChartLine /> },
          ]}
        />

        <SidebarSection
          title="Users"
          icon={<FaUserFriends />}
          items={[
            { name: "New Users", path: "/newusers", icon: <FaUserPlus /> },
            { name: "All Users", path: "/allusers", icon: <FaUsers /> },
            { name: "Retail Users", path: "/retailusers", icon: <FaStore /> },
            { name: "Manufacturer Users", path: "manufactures", icon: <RiUserSettingsFill /> },
            { name: "Add Users", path: "/addusers", icon: <FaUserPlus /> },
            { name: "All Customers", path: "/allcustomers", icon: <RiCustomerService2Fill /> },
          ]}
        />

        <SidebarSection
          title="Billing & Finance"
          icon={<RiBillFill />}
          items={[
            { name: "Billing", path: "/billings", icon: <RiBillFill /> },
            { name: "Invoice", path: "/invoice", icon: <FaFileInvoice /> },
           
          ]}
        />

        {/* <SidebarSection
  title="Wallet"
  icon={< />} 
  items={[
    {
      name: "Wallet Overview",
      path: "/wallet",
      icon: <FaWallet />, // You can change this to <RiBillFill /> if you want billing-style icon
    },
  ]}
/> */}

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


        <SidebarSection
          title="Reviews"
          icon={<FaStar />}
          items={[{ name: "Product Reviews", path: "/reviews", icon: <MdReviews /> }]}
        />

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-3 text-gray font-bold  transition rounded ${
              isActive ? "bg-bgcolor text-black font-semibold" : "text-gray-800 hover:bg-bgcolor"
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
