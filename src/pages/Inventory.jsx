import {Search,Filter,Plus,Download,Eye,Trash2,Edit,Boxes,CheckCircle,AlertTriangle,XCircle,ChevronLeft,ChevronRight,} from "lucide-react";
import AddItemModel from "../components/AddItemModel";
import { useEffect, useState } from "react";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState(null);
  const [showAddModel, setShowAddModel] = useState(false);

  const ITEMS_PER_PAGE = 15;

  const fetchInventoryItems = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `http://localhost:8080/api/inward/inventory?page=${currentPage-1}&size=${ITEMS_PER_PAGE}&search=${searchTerm}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setItems(result.data || []); // Changed from result.data.content to result.data
        // If your backend doesn't return totalElements, you might need to get it differently
        setTotalItems(result.data?.length || 0); // Temporary solution
      } else {
        throw new Error(result.message || "Failed to fetch inventory items");
      }
    } catch (error) {
      console.error("Error fetching inventory items:", error);
      setError(error.message);
      setItems([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventoryItems();
  }, [currentPage, searchTerm]);

  // Calculate status counts based on current items
  const statusCounts = {
    total: items.length,
    available: items.filter(item => item.quantity > 2).length,
    low: items.filter(item => item.quantity === 1 || item.quantity === 2).length,
    out: items.filter(item => item.quantity === 0).length
  };

  const getStatus = (quantity) => {
    if (quantity === 0) return "Out of Stock";
    if (quantity <= 2) return "Low Stock";
    return "Available";
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Available": return "text-green-600 bg-green-100";
      case "Low Stock": return "text-orange-500 bg-orange-100";
      default: return "text-red-600 bg-red-100";
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete ${item.assetName}?`)) return;
    
    try {
      const response = await fetch(
        `http://localhost:8080/api/inward/inventory/${item.assetId}`,
        { method: 'DELETE' }
      );
      
      const result = await response.json();
      
      if (result.success) {
        fetchInventoryItems(); // Refresh data
      } else {
        throw new Error(result.message || "Delete failed");
      }
    } catch (error) {
      console.error("Delete error:", error);
      setError(error.message);
    }
  };

  // Cards data
  const cards = [
    {
      title: "Total Stocks",
      value: statusCounts.total,
      icon: <Boxes size={28} className="text-blue-600" />,
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      title: "Available",
      value: statusCounts.available,
      icon: <CheckCircle size={28} className="text-green-600" />,
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      title: "Low Stocks",
      value: statusCounts.low,
      icon: <AlertTriangle size={28} className="text-orange-500" />,
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      title: "Out of Stock",
      value: statusCounts.out,
      icon: <XCircle size={28} className="text-red-600" />,
      bg: "bg-red-50",
      border: "border-red-200",
    },
  ];

  return (
    <div className="p-4 bg-white min-h-screen rounded-xl shadow">
      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          Error: {error}
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`p-5 rounded-2xl shadow-md border ${card.border} ${card.bg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.title}</p>
                <h2 className="text-2xl font-bold text-gray-800">{card.value}</h2>
              </div>
              <div className="p-2 bg-white rounded-full shadow">{card.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <div className="flex items-center w-full md:w-1/2 gap-2">
          <div className="relative w-full">
            <Search className="absolute top-2.5 left-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border rounded-md text-sm text-gray-700 hover:bg-gray-100">
            <Filter size={16} />
            Filters
          </button>
        </div>

        <div className="flex gap-3">
          <button 
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow"
            onClick={() => setShowAddModel(true)}
          >
            <Plus size={16} />
            Add New Stock
          </button>
          <button 
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow"
            onClick={() => console.log("Export data")}
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
        <div>
          Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{' '}
          {Math.min(currentPage * ITEMS_PER_PAGE, items.length)} of {items.length} entries
          {searchTerm && (
            <span className="ml-2 text-blue-600">
              (filtered from {items.length} total entries)
            </span>
          )}
        </div>
        <div>
          Page {currentPage} of {Math.ceil(items.length / ITEMS_PER_PAGE)}
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto border rounded-lg shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b text-gray-600">
                <tr>
                  <th className="px-4 py-3">Asset Name</th>
                  <th className="px-4 py-3">Asset ID</th>
                  <th className="px-4 py-3">Serial Number</th>
                  <th className="px-4 py-3">Purchase Date</th>
                  <th className="px-4 py-3">Section</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {items.length > 0 ? (
                  items.map((item) => {
                    const status = getStatus(item.quantity);
                    return (
                      <tr key={item.assetId} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{item.assetName}</td>
                        <td className="px-4 py-3">{item.assetId}</td>
                        <td className="px-4 py-3">{item.serialNumber}</td>
                        <td className="px-4 py-3">
                          {item.purchaseDate ? new Date(item.purchaseDate).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-4 py-3">{item.section}</td>
                        <td className="px-4 py-3">
                          <span className={`font-medium ${
                            item.quantity === 0 ? 'text-red-600' :
                            item.quantity <= 2 ? 'text-orange-500' :
                            'text-green-600'
                          }`}>
                            {item.quantity}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {item.price ? `₹${item.price.toFixed(2)}` : 'N/A'}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                            {status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center gap-3 text-gray-600">
                            <Edit 
                              className="cursor-pointer hover:text-purple-600 transition-colors" 
                              size={18}
                              onClick={() => console.log("Edit item:", item)}
                              title="Edit"
                            />
                            <Trash2 
                              className="cursor-pointer hover:text-red-600 transition-colors" 
                              size={18}
                              onClick={() => handleDelete(item)}
                              title="Delete"
                            />
                            <Eye 
                              className="cursor-pointer hover:text-blue-600 transition-colors" 
                              size={18}
                              onClick={() => console.log("View item:", item)}
                              title="View"
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center text-gray-500 py-6">
                      {searchTerm ? 'No matching records found.' : 'No inventory items available.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {Math.ceil(items.length / ITEMS_PER_PAGE) > 1 && (
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.ceil(items.length / ITEMS_PER_PAGE) }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1 rounded-md ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'border hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === Math.ceil(items.length / ITEMS_PER_PAGE)}
                className="flex items-center gap-1 px-3 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      {/* Add Modal */}
            {showAddModel && (
              <AddItemModel
                onClose={() => {
                  setShowAddModel(false);
                  fetchItems(); //refresh the list after adding
                }}
              />
            )}
    </div>
  );
}