import Sidebar from "../components/Sidebar";

const ApprovedClients = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Approved Clients</h1>

        <div className="bg-white p-4 rounded-xl shadow">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John</td>
                <td>john@email.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ApprovedClients;