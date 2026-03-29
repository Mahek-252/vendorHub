import { useNavigate } from "react-router-dom";

const RoleCard = ({ title, icon, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-2xl shadow-lg w-56 text-center cursor-pointer 
                 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
    >
      <div className="text-4xl text-blue-600 mb-3">{icon}</div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-500 text-sm mt-2">{description}</p>
    </div>
  );
};

export default RoleCard;