import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const ClientDetails = () => {
  const { id } = useParams();

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Client Details</h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <p><b>ID:</b> {id}</p>
          <p><b>Name:</b> Client Name</p>
          <p><b>Email:</b> client@email.com</p>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;