import React from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import AdminPanel from './SuperAdminPanel';
import ManufacturerDashboard from "./ManufacturerAdmin";
import RetailDashboard from "./RetailsAdmin";
import RetailsAdmin from './RetailsAdmin';



const App = () => {

    React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);


  return (
    <>
    <AdminPanel/>
    {/* <ManufacturerDashboard/> */}
    {/* <RetailsAdmin/> */}
   
    </>
  )
}

export default App


// import React, { useState, useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import AdminPanel from "./SuperAdminPanel";
// import ManufacturerDashboard from "./ManufacturerAdmin";
// import RetailsAdmin from "./RetailsAdmin";
// import Login from "./Login";

// const App = () => {
//   const [userRole, setUserRole] = useState(null);

//   useEffect(() => {
//     AOS.init({
//       offset: 100,
//       duration: 800,
//       easing: "ease-in-sine",
//       delay: 100,
//     });
//     AOS.refresh();
//   }, []);

//   const renderDashboard = () => {
//     switch (userRole) {
//       case "SuperAdmin":
//         return <AdminPanel />;
//       case "Manufacturer":
//         return <ManufacturerDashboard />;
//       case "Retail":
//         return <RetailsAdmin />;
//       default:
//         return <Login onLogin={setUserRole} />;
//     }
//   };

//   return <>{renderDashboard()}</>;
// };

// export default App;
