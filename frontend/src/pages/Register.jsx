import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [preferences, setPreferences] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("Please fill all required fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === email)) {
      alert("User already exists");
      return;
    }

    const newUser = { name, email, password, role };
    if (role === "vendor") newUser.company = company;
    if (role === "client") newUser.preferences = preferences;

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully!");
    navigate(`/login/${role}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-300 flex items-center justify-center relative px-4 py-8">
      {/* Top-left logo */}
      <div className="absolute top-4 left-4">
        <h1
          className="text-3xl font-bold text-indigo-900 cursor-pointer"
          onClick={() => navigate("/")}
        >
          VendorHub
        </h1>
      </div>

      {/* Card Container */}
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-sm p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Create Your Account
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-600 font-medium mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-600 font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="abc@example.com"
            className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-600 font-medium mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

      

        {/* Conditional Fields */}
        {role === "vendor" && (
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-1">Company Name</label>
            <input
              type="text"
              placeholder="Your Company"
              className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
        )}

        {role === "client" && (
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-1">Event Preferences</label>
            <input
              type="text"
              placeholder="Wedding, Birthday, Conference..."
              className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
            />
          </div>
        )}

        {/* Register Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-4 hover:bg-indigo-700 transition font-semibold text-sm"
        >
          Register
        </button>

        <p
          onClick={() => navigate(`/login/${role}`)}
          className="mt-4 text-center text-indigo-600 cursor-pointer hover:underline"
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
};

export default Register;