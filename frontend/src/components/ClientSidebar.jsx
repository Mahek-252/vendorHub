import { FaHome, FaStore, FaEnvelope } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const ClientSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/client" },
    { name: "Browse Vendors", icon: <FaStore />, path: "/client/vendors" },
    { name: "Messages", icon: <FaEnvelope />, path: "/client/messages" },
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-screen p-5">
      <h2 className="text-2xl font-bold mb-8 text-blue-700">Client Portal</h2>

      <ul className="space-y-4">
        {menu.map((item, i) => (
          <li
            key={i}
            onClick={() => navigate(item.path)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer
              ${
                location.pathname === item.path
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100"
              }`}
          >
            {item.icon}
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClientSidebar;