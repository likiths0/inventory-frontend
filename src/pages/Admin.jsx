import { useState, useEffect } from "react";
import { Users, FileText, Package, Bell, Settings, TrendingUp, DollarSign, Edit, Trash2, Plus, Eye, Check, X } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const tabs = [
    { key: "dashboard", label: "Dashboard", icon: <FileText size={16} /> },
    { key: "users", label: "Users", icon: <Users size={16} /> },
    { key: "challans", label: "Challans", icon: <Package size={16} /> },
    { key: "notifications", label: "Notifications", icon: <Bell size={16} /> },
    { key: "settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardContent />;
      case "users":
        return <UserManagement />;
      case "challans":  
        return <ChallanManagement />;
      case "notifications":
        return <NotificationsPanel />;
      case "settings":
        return <AdminSettings />;
      default:
        return null;
    }
  };

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <div className="flex gap-3 border-b bg-white rounded-t-lg">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-t-lg border-b-2 transition-all duration-200 ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-blue-600 hover:bg-gray-50"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-b-lg rounded-tr-lg shadow-lg p-6">
        {renderContent()}
      </div>
    </div>
  );
}


//The complete Admin Dashboard functions.
function DashboardContent() {

  const [challanCount ,setChallanCount]= useState(0);
  const [activeUserCount, setActiveUserCount] = useState(0);
  

  useEffect(()=>{
    fetch("http://localhost:8080/api/delivery-challans/count")
    .then((response) => response.json())
    .then((data) => setChallanCount(data.data))
    .catch((error) => console.error("Error fetching challan count:", error));
  },[]);


  useEffect(() => {
  fetch("http://localhost:8080/api/users/count")
    .then((res) => res.json())
    .then((res) => {
      if (res.success) {
        setActiveUserCount(res.data.data); 
      }
    })
    .catch((err) => console.error("Error fetching active user count:", err));
}, []);

  const revenueData = [
    { month: 'Jan', revenue: 45000, orders: 120 },
    { month: 'Feb', revenue: 52000, orders: 140 },
    { month: 'Mar', revenue: 48000, orders: 130 },
    { month: 'Apr', revenue: 61000, orders: 165 },
    { month: 'May', revenue: 55000, orders: 150 },
    { month: 'Jun', revenue: 67000, orders: 180 },
  ];

  const stockData = [
    { category: 'IT', stock: 245, value: 125000 },
    { category: 'MECH', stock: 180, value: 85000 },
    { category: 'ELECTRICAL', stock: 320, value: 95000 },
    { category: 'GENERAL', stock: 150, value: 65000 },
    { category: 'NONE', stock: 400, value: 45000 },
  ];

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalStock = stockData.reduce((sum, item) => sum + item.stock, 0);
  const totalStockValue = stockData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card title="Total Challans" value={challanCount} color="blue" icon={<Package size={20} />} /> {/*working*/}
        <Card title="Pending Approvals" value="5" color="yellow" icon={<Bell size={20} />} />
        <Card title="Active Users" value={activeUserCount} color="green" icon={<Users size={20} />} />  {/*working*/}
        <Card title="Total Stock Items" value={totalStock.toLocaleString()} color="purple" icon={<Package size={20} />} />
        <Card title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} color="emerald" icon={<DollarSign size={20} />} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={20} />
            Revenue Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Package className="text-green-600" size={20} />
            Stock by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip formatter={(value) => [value, 'Stock']} />
              <Bar dataKey="stock" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stock Value Summary */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Stock Value Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">₹{totalStockValue.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Stock Value</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">{totalStock}</p>
            <p className="text-sm text-gray-600">Total Items</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">{stockData.length}</p>
            <p className="text-sm text-gray-600">Categories</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, color = "gray", icon }) {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-600",
    green: "bg-green-50 border-green-200 text-green-600",
    purple: "bg-purple-50 border-purple-200 text-purple-600",
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-600",
    gray: "bg-gray-50 border-gray-200 text-gray-600"
  };

  return (
    <div className={`p-4 rounded-xl border-2 ${colorClasses[color]} transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-700">{title}</h3>
        {icon}
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}






// The complete user management funtions.
function UserManagement() {
  const [users, setUsers] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "", email: "", role: "User", status: "Active", password: ""
  });

  // 🔁 Fetch users from backend on load
  useEffect(() => {
    fetchUsers();
  }, []);
const fetchUsers = async () => {
  try {
    const res = await fetch("http://localhost:8080/api/users");
    const data = await res.json();

    const processedUsers = data.map(user => ({
      ...user,
      status: user.enable ? "Active" : "Inactive",
      lastLogin: user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "Never"
    }));

    setUsers(processedUsers);
  } catch (err) {
    console.error("Failed to fetch users:", err);
  }
};
const handleAddUser = async () => {
  if (formData.name && formData.email && formData.password) {
    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      enable: formData.status === "Active"
    };

    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
      });

      if (response.ok) {
        const savedUser = await response.json();

        setUsers([...users, {
          ...savedUser,
          status: savedUser.enable ? "Active" : "Inactive",
          lastLogin: savedUser.lastLogin
            ? new Date(savedUser.lastLogin).toLocaleString()
            : "Never"
        }]);

        setFormData({ name: "", email: "", role: "User", status: "Active", password: "" });
        setShowAddForm(false);
      } else {
        const errorText = await response.text();
        alert("Error: " + errorText);
      }
    } catch (err) {
      console.error("Error saving user:", err);
      alert("Something went wrong while saving user.");
    }
  } else {
    alert("Please fill all the fields including password.");
  }
};

  const handleEditUser = (user) => {
    setEditingUser(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.enable ? "Active" : "Inactive",
      password: "",
    });
    setShowAddForm(true);
  };

  const handleUpdateUser = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/users/${editingUser}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          role: formData.role,
          enable: formData.status === "Active",
        }),
      });

      if (response.ok) {
        fetchUsers();
        setEditingUser(null);
        setShowAddForm(false);
        setFormData({ name: "", email: "", role: "User", status: "Active", password: "" });
      } else {
        const text = await response.text();
        alert("Update failed: " + text);
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/users/${id}`, { method: "DELETE" });
      fetchUsers();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const getRoleColor = (role) => {
    switch(role) {
      case "ADMIN": return "bg-red-100 text-red-800";
      case "MANAGER": return "bg-blue-100 text-blue-800";
      case "USER": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status) => {
    return status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage user accounts, roles, and permissions</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={16} />
          Add User
        </button>
      </div>

      {/* Add/Edit User Form */}
      {showAddForm && (
        <div className="bg-gray-50 p-6 rounded-xl border">
          <h3 className="text-lg font-semibold mb-4">
            {editingUser ? "Edit User" : "Add New User"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="User">USER</option>
                <option value="Manager">MANAGER</option>
                <option value="Admin">ADMIN</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {editingUser ? "New Password (leave blank to keep current)" : "Password"}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter password"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={editingUser ? handleUpdateUser : handleAddUser}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {editingUser ? "Update User" : "Add User"}
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingUser(null);
                setFormData({ name: "", email: "", role: "USER", status: "Active", password: "" });
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          user.status === "Active"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }`}>
          {user.status}
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {user.lastLogin}
      </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditUser(user)}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="text-red-600 hover:text-red-900 p-1 rounded transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}






//The complete Challan Management functions.
const ChallanManagement = () => {
  const [challans, setChallans] = useState([
    { 
      id: 1, 
      challanNo: "DC-2023-001", 
      partyName: "ABC Traders", 
      date: "2023-07-15", 
      amount: 12500, 
      status: "Delivered",
      items: 5,
      approved: true,
      approvedBy: "Admin User",
      approvedAt: "2023-07-15T14:30:00",
      itemsList: [
        { id: 1, name: "Product A", quantity: 2, rate: 2500 },
        { id: 2, name: "Product B", quantity: 3, rate: 2500 }
      ]
    },
    { 
      id: 2, 
      challanNo: "DC-2023-002", 
      partyName: "XYZ Enterprises", 
      date: "2023-07-18", 
      amount: 18750, 
      status: "Pending Approval",
      items: 8,
      approved: false,
      itemsList: [
        { id: 1, name: "Product C", quantity: 5, rate: 1500 },
        { id: 2, name: "Product D", quantity: 3, rate: 3750 }
      ]
    },
    { 
      id: 3, 
      challanNo: "DC-2023-003", 
      partyName: "Global Suppliers", 
      date: "2023-07-20", 
      amount: 9200, 
      status: "Approved",
      items: 3,
      approved: true,
      approvedBy: "Admin User",
      approvedAt: "2023-07-20T10:15:00",
      itemsList: [
        { id: 1, name: "Product E", quantity: 3, rate: 3066.67 }
      ]
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'approval',
      title: 'Challan Approval Required',
      message: 'DC-2023-002 for XYZ Enterprises needs your approval',
      timestamp: '2023-07-18T10:30:00',
      read: false,
      challanId: 2
    },
    {
      id: 2,
      type: 'system',
      title: 'Challan Approved',
      message: 'DC-2023-001 for ABC Traders has been approved',
      timestamp: '2023-07-15T14:35:00',
      read: true,
      challanId: 1
    }
  ]);

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    dateFrom: '',
    dateTo: '',
    search: ''
  });
  const [selectedChallan, setSelectedChallan] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  // Filter challans based on filter criteria
  const filteredChallans = challans.filter(challan => {
    return (
      (filters.status === '' || challan.status === filters.status) &&
      (filters.dateFrom === '' || challan.date >= filters.dateFrom) &&
      (filters.dateTo === '' || challan.date <= filters.dateTo) &&
      (filters.search === '' || 
       challan.partyName.toLowerCase().includes(filters.search.toLowerCase()) ||
       challan.challanNo.toLowerCase().includes(filters.search.toLowerCase()))
    );
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Pending Approval': return 'bg-orange-100 text-orange-800';
      case 'Approved': return 'bg-blue-100 text-blue-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (id) => {
    setChallans(challans.filter(challan => challan.id !== id));
  };

  const handleApprove = (id) => {
    const updatedChallans = challans.map(challan => 
      challan.id === id 
        ? { 
            ...challan, 
            status: "Approved",
            approved: true,
            approvedBy: "Admin User",
            approvedAt: new Date().toISOString()
          }
        : challan
    );
    
    setChallans(updatedChallans);
    
    // Add approval notification
    const approvedChallan = challans.find(c => c.id === id);
    addNotification({
      type: 'system',
      title: 'Challan Approved',
      message: `${approvedChallan.challanNo} for ${approvedChallan.partyName} has been approved`,
      timestamp: new Date().toISOString(),
      read: false,
      challanId: id
    });
  };

  const handleReject = (id) => {
    const updatedChallans = challans.map(challan => 
      challan.id === id 
        ? { ...challan, status: "Rejected", approved: false }
        : challan
    );
    
    setChallans(updatedChallans);
    
    // Add rejection notification
    const rejectedChallan = challans.find(c => c.id === id);
    addNotification({
      type: 'system',
      title: 'Challan Rejected',
      message: `${rejectedChallan.challanNo} for ${rejectedChallan.partyName} has been rejected`,
      timestamp: new Date().toISOString(),
      read: false,
      challanId: id
    });
  };

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const viewChallanDetails = (challan) => {
    setSelectedChallan(challan);
    setShowViewModal(true);
  };

  const renderActionButtons = (challan) => {
    return (
      <div className="flex space-x-2">
        <button 
          onClick={() => viewChallanDetails(challan)}
          className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors"
          title="View"
        >
          <Eye size={16} />
        </button>
        
        {challan.status === "Pending Approval" && (
          <>
            <button 
              onClick={() => handleApprove(challan.id)}
              className="text-green-600 hover:text-green-900 p-1 rounded transition-colors"
              title="Approve"
            >
              <Check size={16} />
            </button>
            <button 
              onClick={() => handleReject(challan.id)}
              className="text-red-600 hover:text-red-900 p-1 rounded transition-colors"
              title="Reject"
            >
              <X size={16} />
            </button>
          </>
        )}
        
        {challan.status !== "Pending Approval" && (
          <button 
            className="text-green-600 hover:text-green-900 p-1 rounded transition-colors"
            title="Edit"
          >
            <Edit size={16} />
          </button>
        )}
        
        <button 
          onClick={() => handleDelete(challan.id)}
          className="text-red-600 hover:text-red-900 p-1 rounded transition-colors"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header and Filters (same as before) */}
      
      {/* Challans Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Challan No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Party Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredChallans.map((challan) => (
                <tr key={challan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {challan.challanNo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {challan.partyName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {challan.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {challan.items}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ₹{challan.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(challan.status)}`}>
                      {challan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {renderActionButtons(challan)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Challan Modal */}
      {showViewModal && selectedChallan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-gray-900">
                  Challan Details: {selectedChallan.challanNo}
                </h3>
                <button 
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900">Party Information</h4>
                  <p className="text-gray-600">{selectedChallan.partyName}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Challan Date</h4>
                  <p className="text-gray-600">{selectedChallan.date}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Status</h4>
                  <p className="text-gray-600">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedChallan.status)}`}>
                      {selectedChallan.status}
                    </span>
                  </p>
                </div>
                
                {selectedChallan.approved && (
                  <div>
                    <h4 className="font-medium text-gray-900">Approval Details</h4>
                    <p className="text-gray-600">
                      Approved by {selectedChallan.approvedBy} on {new Date(selectedChallan.approvedAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-6">
                <h4 className="font-medium text-gray-900 mb-2">Items</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedChallan.itemsList.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{item.name}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{item.quantity}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">₹{item.rate.toLocaleString()}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">₹{(item.quantity * item.rate).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                {selectedChallan.status === "Pending Approval" && (
                  <>
                    <button
                      onClick={() => {
                        handleApprove(selectedChallan.id);
                        setShowViewModal(false);
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Approve Challan
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedChallan.id);
                        setShowViewModal(false);
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Reject Challan
                    </button>
                  </>
                )}
                <button
                  onClick={() => setShowViewModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};



const NotificationsPanel = ({ 
  notifications = [], 
  onApproveChallan, 
  onRejectChallan,
  markAllAsRead: markAllAsReadProp
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const filteredNotifications = localNotifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notification.read;
    return notification.type === activeTab;
  });

  const markAsRead = (id) => {
    setLocalNotifications(prev => prev.map(notif => 
      notif.id === id ? {...notif, read: true} : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setLocalNotifications(prev => prev.map(notif => ({...notif, read: true})));
    if (markAllAsReadProp) markAllAsReadProp();
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'approval': return <FileText className="text-blue-500" size={18} />;
      case 'alert': return <Bell className="text-yellow-500" size={18} />;
      case 'system': return <Settings className="text-purple-500" size={18} />;
      default: return <Bell className="text-gray-500" size={18} />;
    }
  };

  const handleApproveFromNotification = (notification) => {
    onApproveChallan(notification.challanId);
    markAsRead(notification.id);
  };

  const handleRejectFromNotification = (notification) => {
    onRejectChallan(notification.challanId);
    markAsRead(notification.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
          <p className="text-gray-600">Manage system alerts and approvals</p>
        </div>
        <button
          onClick={handleMarkAllAsRead}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Mark All as Read
        </button>
      </div>

      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'all' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          All Notifications
        </button>
        <button
          onClick={() => setActiveTab('unread')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'unread' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Unread
        </button>
        <button
          onClick={() => setActiveTab('approval')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'approval' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Approvals
        </button>
        <button
          onClick={() => setActiveTab('alert')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'alert' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Alerts
        </button>
      </div>

      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white p-6 rounded-lg border text-center text-gray-500">
            No notifications found
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div 
              key={notification.id} 
              className={`bg-white p-4 rounded-lg border ${!notification.read ? 'border-l-4 border-l-blue-500' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-900">{notification.title}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(notification.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  
                  {notification.type === 'approval' && notification.message.includes('needs your approval') && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleApproveFromNotification(notification)}
                        className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectFromNotification(notification)}
                        className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  
                  {!notification.read && notification.type !== 'approval' && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs text-blue-600 mt-2 hover:text-blue-800"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};






//The complete Admin Settings functions.
function AdminSettings() {
  const [settings, setSettings] = useState({
    companyName: "CEDLabs Pvt Ltd",
    taxRate: 18,
    invoicePrefix: "INV",
    challanPrefix: "DC",
    logo: "",
    address: "1st Floor, M5, 3rd Cross, KSFC Industrial Area, BH Road, Tumakuru- 572103",
    contactEmail: "info@cedlabs.in",
    contactPhone: "9900217610"
  });

  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({...settings, [name]: value});
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Settings saved successfully!');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Admin Settings</h2>
        <p className="text-gray-600">Configure system-wide settings and preferences</p>
      </div>

      {/* Settings Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'general' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          General
        </button>
        <button
          onClick={() => setActiveTab('tax')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'tax' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Tax Settings
        </button>
        <button
          onClick={() => setActiveTab('document')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'document' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Document Settings
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`px-4 py-2 font-medium text-sm ${activeTab === 'contact' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
        >
          Contact Info
        </button>
      </div>

      {/* Settings Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        {activeTab === 'general' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Logo</label>
              <div className="flex items-center gap-4">
                {settings.logo ? (
                  <img src={settings.logo} alt="Company Logo" className="h-16 w-16 object-contain" />
                ) : (
                  <div className="h-16 w-16 bg-gray-100 flex items-center justify-center rounded-lg">
                    <span className="text-gray-400">No logo</span>
                  </div>
                )}
                <button className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-sm">
                  Upload Logo
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tax' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Default Tax Rate (%)</label>
              <input
                type="number"
                name="taxRate"
                value={settings.taxRate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        {activeTab === 'document' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Prefix</label>
              <input
                type="text"
                name="invoicePrefix"
                value={settings.invoicePrefix}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Challan Prefix</label>
              <input
                type="text"
                name="challanPrefix"
                value={settings.challanPrefix}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Address</label>
              <textarea
                name="address"
                value={settings.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={settings.contactEmail}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
              <input
                type="text"
                name="contactPhone"
                value={settings.contactPhone}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
} 