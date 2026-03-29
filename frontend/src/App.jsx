import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public pages
import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";


// Admin
import AdminDashboard from "./pages/AdminDashboard";
import Vendors from "./pages/Vendors";

// Vendor
import VendorDashboard from "./pages/VendorDashboard";

// Client
import ClientDashboard from "./pages/ClientDashboard";
import BrowseVendors from "./pages/BrowseVendors";
import VendorProfile from "./pages/VendorProfile";
import Messages from "./pages/Messages";

// ProtectedRoute
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<RoleSelect />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/register/:role" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Login />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/vendors"
          element={
            <ProtectedRoute allowedRole="admin">
              <Vendors />
            </ProtectedRoute>
          }
        />

        {/* Vendor Routes */}
        <Route
          path="/vendor"
          element={
            <ProtectedRoute allowedRole="vendor">
              <VendorDashboard />
            </ProtectedRoute>
          }
        />

        {/* Client Routes */}
        <Route
          path="/client"
          element={
            <ProtectedRoute allowedRole="client">
              <ClientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/vendors"
          element={
            <ProtectedRoute allowedRole="client">
              <BrowseVendors />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/vendor/:id"
          element={
            <ProtectedRoute allowedRole="client">
              <VendorProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/messages"
          element={
            <ProtectedRoute allowedRole="client">
              <Messages />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;