// src/pages/BrowseVendors.jsx
import Sidebar from "../components/Sidebar";
import { useState } from "react";

const BrowseVendors = () => {
  const vendors = JSON.parse(localStorage.getItem("users"))?.filter(u => u.role === "vendor") || [];
  const [requests, setRequests] = useState([]);

  const requestVendor = (email) => {
    if (!requests.includes(email)) setRequests([...requests, email]);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Browse Vendors</h1>
        <ul>
          {vendors.map((v, i) => (
            <li key={i} className="bg-white p-3 mb-2 rounded flex justify-between items-center shadow">
              {v.email}
              <button
                onClick={() => requestVendor(v.email)}
                disabled={requests.includes(v.email)}
                className={`px-3 py-1 rounded ${
                  requests.includes(v.email) ? "bg-gray-400" : "bg-blue-500 text-white"
                }`}
              >
                {requests.includes(v.email) ? "Requested" : "Request"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BrowseVendors;