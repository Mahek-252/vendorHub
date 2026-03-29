// src/pages/AdminDashboard.jsx
import Sidebar from "../components/Sidebar";

const AdminDashboard = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const vendors = users.filter(u => u.role === "vendor").length;
  const clients = users.filter(u => u.role === "client").length;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Total Vendors</h2>
            <p className="text-gray-600">{vendors}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Total Clients</h2>
            <p className="text-gray-600">{clients}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Messages</h2>
            <p className="text-gray-600">0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;