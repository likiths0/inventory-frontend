import { Routes, Route } from 'react-router-dom';
import MainLayout from './MainLayout';
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword';
import PasswordSuccess from './pages/PasswordSuccess';
import Dashboard from './pages/Dashboard';
import Inward from './pages/Inward';
import Inventory from './pages/Inventory';
import Admin from './pages/Admin';
import Outward from './pages/Outward';
import DeliveryChallan from './pages/DeliveryChallan';
import { AuthProvider } from './context/AuthContext.jsx';

export default function App() {
  return (
    <AuthProvider>
    <Routes>
      {/* Auth pages */}
      <Route path="/" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/password-success" element={<PasswordSuccess />} />

      {/* Main layout routes */}
      <Route path="/main" element={<MainLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="inward" element={<Inward />} />
        <Route path="outward" element={<Outward />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="deliverychallan" element={<DeliveryChallan />} />
        {/*<Route path="admin" element={<Admin />} />*/}
      
        {/* Add other nested routes like inventory, challan etc. here */}
        
      </Route>
    </Routes>
    </AuthProvider>
  );
}

