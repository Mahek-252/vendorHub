// src/pages/Vendors.jsx
import Sidebar from "../components/Sidebar";
import { useState } from "react";

const Vendors = () => {
  const [vendors, setVendors] = useState(
    JSON.parse(localStorage.getItem("users"))?.filter(u => u.role === "vendor") || []
  );
  const [email, setEmail] = useState("");

  const handleAdd = () => {
    if (!email) return alert("Email required");
    const newVendor = { email, password: "123456", role: "vendor" };
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newVendor);
    localStorage.setItem("users", JSON.stringify(users));
    setVendors(users.filter(u => u.role === "vendor"));
    setEmail("");
  };

  const handleDelete = (email) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updated = users.filter(u => u.email !== email);
    localStorage.setItem("users", JSON.stringify(updated));
    setVendors(updated.filter(u => u.role === "vendor"));
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Vendors</h1>
        <div className="mb-4 flex gap-2">
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Vendor Email"
            className="border p-2 rounded w-64"
          />
          <button
            onClick={handleAdd}
            className="bg-green-500 text-white px-3 py-2 rounded"
          >
            Add Vendor
          </button>
        </div>
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="border p-2">Email</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v, i) => (
              <tr key={i}>
                <td className="border p-2">{v.email}</td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(v.email)}
                    className="bg-red-500 px-2 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vendors;