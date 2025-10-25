// import "../styles/Sidebar.css";
// import navLinks from "../data/navigation";
// import { Home, Calendar, BarChart2, Settings } from "lucide-react";

// export default function Sidebar() {
//   const icons = {
//     Dashboard: <Home />,
//     Calendar: <Calendar />,
//     Statistics: <BarChart2 />,
//     Setting: <Settings />,
//   };

//   return (
//     <aside className="sidebar">
//       <h3>General</h3>
//       <ul>
//         {navLinks.map((link) => (
//           <li key={link}>
//             <span>{icons[link] || "•"}</span>
//             {link}
//           </li>
//         ))}
//       </ul>
//     </aside>
//   );
// }


import React from "react";
import {
  FaHome,
  FaUserMd,
  FaHeartbeat,
  FaCalendarAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "../styles/Sidebar.css";

export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, active: true },
    { name: "Doctors", icon: <FaUserMd /> },
    { name: "Health Records", icon: <FaHeartbeat /> },
    { name: "Appointments", icon: <FaCalendarAlt /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>HealthCare+</h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`menu-item ${item.active ? "active" : ""}`}
          >
            <span className="icon">{item.icon}</span>
            <span className="label">{item.name}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </aside>
  );
}
