import Sidebar from "../components/Sidebar";

const ClientRequests = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Client Requests</h1>

        <div className="bg-white p-4 rounded-xl shadow">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th>Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Client A</td>
                <td className="text-yellow-500">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClientRequests;