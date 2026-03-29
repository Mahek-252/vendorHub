import ClientSidebar from "../components/ClientSidebar";

const Messages = () => {
  return (
    <div className="flex">
      <ClientSidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Messages</h1>

        <div className="bg-white p-4 rounded-xl shadow h-64">
          <p>No messages yet...</p>
        </div>
      </div>
    </div>
  );
};

export default Messages;