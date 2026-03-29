import { useNavigate } from "react-router-dom";
import RoleCard from "../components/RoleCard";
import { FaUser, FaUserTie, FaBuilding } from "react-icons/fa";

const RoleSelect = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    localStorage.setItem("selectedRole", role);
    navigate(`/login/${role}`);
  };

  return (
    <div className="min-h-screen bg-blue-200 flex flex-col items-center">
      
      {/* 🔹 Top Navbar */}
      <div className="w-full flex items-center p-4">
        <h1
          className="text-2xl font-bold text-blue-900 cursor-pointer"
          onClick={() => navigate("/")}
        >
          VendorHub
        </h1>
      </div>

      {/* 🔹 Main Content */}
      <div className="flex flex-col items-center mt-10 px-4">
        <h1 className="text-4xl font-bold text-blue-900 mb-7 text-center">
          Welcome to VendorHub
        </h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-12 text-center">
          Select Your Role
        </h2>

        {/* 🔹 Pyramid Section */}
        <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
          {/* Top Admin Card */}
          <RoleCard
            title="Admin"
            icon={<FaUserTie />}
            description="Manage clients & vendors"
            onClick={() => handleRoleSelect("admin")}
            className="bg-white shadow-md rounded-xl p-6 hover:scale-105 transition-transform duration-200 w-full md:w-1/3 h-60 flex flex-col justify-between"
          />

          {/* Bottom row: Client & Vendor */}
          <div className="flex flex-col md:flex-row gap-8 w-full justify-center">
            <RoleCard
              title="Client"
              icon={<FaUser />}
              description="Access your services"
              onClick={() => handleRoleSelect("client")}
              className="bg-white shadow-md rounded-xl p-6 hover:scale-105 transition-transform duration-200 flex-1 h-60 flex flex-col justify-between"
            />
            <RoleCard
              title="Vendor"
              icon={<FaBuilding />}
              description="Manage your products"
              onClick={() => handleRoleSelect("vendor")}
              className="bg-white shadow-md rounded-xl p-6 hover:scale-105 transition-transform duration-200 flex-1 h-60 flex flex-col justify-between"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;