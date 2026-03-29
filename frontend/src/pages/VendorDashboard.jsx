// src/pages/VendorDashboard.jsx
import Sidebar from "../components/Sidebar";
import { useState } from "react";

const VendorDashboard = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const clients = users.filter(u => u.role === "client");

  const [approvedClients, setApprovedClients] = useState([]);

  const approveClient = (email) => {
    if (!approvedClients.includes(email)) setApprovedClients([...approvedClients, email]);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Vendor Dashboard</h1>
        <h2 className="text-xl font-semibold mb-2">Clients Requests</h2>
        <ul>
          {clients.map((c, i) => (
            <li key={i} className="bg-white p-3 mb-2 rounded flex justify-between items-center shadow">
              {c.email}
              <button
                onClick={() => approveClient(c.email)}
                disabled={approvedClients.includes(c.email)}
                className={`px-3 py-1 rounded ${
                  approvedClients.includes(c.email) ? "bg-gray-400" : "bg-green-500 text-white"
                }`}
              >
                {approvedClients.includes(c.email) ? "Approved" : "Approve"}
              </button>
            </li>
          ))}
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">Approved Clients</h2>
        <ul>
          {approvedClients.map((c, i) => (
            <li key={i} className="bg-white p-3 mb-2 rounded shadow">{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default VendorDashboard;