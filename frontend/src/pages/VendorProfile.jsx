import { useParams } from "react-router-dom";
import ClientSidebar from "../components/ClientSidebar";

const VendorProfile = () => {
  const { id } = useParams();

  return (
    <div className="flex">
      <ClientSidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Vendor Profile</h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <p><b>ID:</b> {id}</p>
          <p><b>Name:</b> Vendor Name</p>
          <p><b>Category:</b> Design</p>

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;