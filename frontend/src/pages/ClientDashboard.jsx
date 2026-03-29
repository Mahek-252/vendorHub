import ClientSidebar from "../components/ClientSidebar";

const ClientDashboard = () => {
  return (
    <div className="flex">
      <ClientSidebar /> {/* sidebar component */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        {/* dashboard content */}
      </div>
    </div>
  );
};

export default ClientDashboard;