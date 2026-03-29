import { FaHome, FaUsers, FaCheck, FaEnvelope, FaBuilding, FaUserTie } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const role = user?.role;

  // Role-based menu
  const menu =
    role === "admin"
      ? [
          { name: "Dashboard", icon: <FaHome />, path: "/admin" },
          { name: "Vendors", icon: <FaUsers />, path: "/admin/vendors" },
          { name: "Clients", icon: <FaUsers />, path: "/admin/clients" },
          { name: "Messages", icon: <FaEnvelope />, path: "/admin/messages" },
        ]
      : role === "vendor"
      ? [
          { name: "Dashboard", icon: <FaHome />, path: "/vendor" },
          { name: "Client Requests", icon: <FaUsers />, path: "/vendor/requests" },
          { name: "Approved Clients", icon: <FaCheck />, path: "/vendor/approved" },
        ]
      : [
          { name: "Dashboard", icon: <FaHome />, path: "/client" },
          { name: "Browse Vendors", icon: <FaBuilding />, path: "/client/vendors" },
          { name: "Messages", icon: <FaEnvelope />, path: "/client/messages" },
        ];

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="w-64 bg-white shadow-lg h-screen p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-bold mb-8 text-blue-700">VendorHub</h2>
        <ul className="space-y-4">
          {menu.map((item, i) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <li
                key={i}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
                  isActive ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
                }`}
              >
                {item.icon} {item.name}
              </li>
            );
          })}
        </ul>
      </div>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-3 py-2 rounded mt-6 hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;