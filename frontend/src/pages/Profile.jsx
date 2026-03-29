import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      navigate("/login/client"); // default to client login if no user found
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate(`/login/${user.role}`);
  };

  if (!user) return null; // or a loading spinner

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-300 flex items-center justify-center p-6 relative">
      {/* Top-left logo */}
      <div className="absolute top-4 left-4">
        <h1
          className="text-3xl font-bold text-indigo-900 cursor-pointer"
          onClick={() => navigate("/")}
        >
          EventHub
        </h1>
      </div>

      {/* Profile Card */}
      <div className="bg-white shadow-2xl rounded-2xl max-w-md w-full p-8 sm:p-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          {user.name}'s Profile
        </h2>

        <div className="mb-4">
          <strong className="text-gray-700">Full Name:</strong> {user.name}
        </div>

        <div className="mb-4">
          <strong className="text-gray-700">Email:</strong> {user.email}
        </div>

        <div className="mb-4">
          <strong className="text-gray-700">Role:</strong> {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </div>

        {user.role === "vendor" && (
          <div className="mb-4">
            <strong className="text-gray-700">Company:</strong> {user.company || "-"}
          </div>
        )}

        {user.role === "client" && (
          <div className="mb-4">
            <strong className="text-gray-700">Event Preferences:</strong> {user.preferences || "-"}
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-6 hover:bg-indigo-700 transition font-semibold text-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;