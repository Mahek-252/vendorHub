import { useParams } from "react-router-dom";

const Dashboard = () => {
  const { role } = useParams();

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        {role.toUpperCase()} Dashboard
      </h1>

      {role === "admin" && (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Client Activities</h3>
            <p className="text-gray-500 mt-2">View all clients...</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Vendor Activities</h3>
            <p className="text-gray-500 mt-2">View all vendors...</p>
          </div>
        </div>
      )}

      {role === "client" && <p>Client dashboard content</p>}
      {role === "vendor" && <p>Vendor dashboard content</p>}
    </div>
  );
};

export default Dashboard;