import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { role } = useParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );

    if (!user) {
      alert("Invalid credentials or role");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/profile");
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
          {role.charAt(0).toUpperCase() + role.slice(1)} Login
        </h2>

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

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-4 hover:bg-indigo-700 transition font-semibold text-sm"
        >
          Login
        </button>

        <p
          onClick={() => navigate(`/register/${role}`)}
          className="mt-4 text-center text-indigo-600 cursor-pointer hover:underline"
        >
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
};

export default Login;