import AddItemModel from "../components/AddItemModel";
import { Search, Plus, Filter, Eye, Trash2, Edit, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import React from 'react';

export default function Inward() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModel, setShowAddModel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);

  const ITEMS_PER_PAGE = 15;

  //Fetch items from server with pagination
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/api/inward?page=${currentPage-1}&size=${ITEMS_PER_PAGE}${searchTerm ? `&search=${searchTerm}` : ''}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      if (result.success) {
        setItems(result.data.content); // Assuming paginated response
        setTotalItems(result.data.totalElements);
      } else {
        console.error("Failed to fetch items:", result.message);
        // Add user notification here
      }
    } catch (error) {
      console.error("Error fetching items:", error);
      // Add user notification here
    } finally {
      setLoading(false);
    }
  };

  //Fetch items when page changes or component mounts
  useEffect(() => {
    fetchItems();
  }, [currentPage, searchTerm]);


  // Pagination calculations
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generate page numbers with ellipsis
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = 1;
    let end = totalPages;

    if (totalPages > maxVisible) {
      if (currentPage <= 3) {
        end = maxVisible;
      } else if (currentPage >= totalPages - 2) {
        start = totalPages - maxVisible + 1;
      } else {
        start = currentPage - 2;
        end = currentPage + 2;
      }
    }

    if (start > 1) pages.push(1, '...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages) pages.push('...', totalPages);

    return pages;
  };


  const handleEdit = (item) => {
    // Add your edit logic here
    console.log("Edit item:", item);
  };

  const handleDelete = async (item) => {
  if (!window.confirm(`Are you sure you want to delete ${item.assetName}?`)) return;
  
  try {
    const response = await fetch(`http://localhost:8080/api/inward/inventory/${item.assetId}`, {
      method: 'DELETE'
    });
    
    const result = await response.json();
    
    if (result.success) {
      // Show success message
      fetchItems(); // Refresh the list
    } else {
      console.error("Delete failed:", result.message);
      // Show error message
    }
  } catch (error) {
    console.error("Error deleting item:", error);
    // Show error message
  }
};

  const handleView = (item) => {
    // Add your view logic here
    console.log("View item:", item);
  };

  return (
    <div className="p-4 bg-white min-h-screen rounded-xl shadow">
      {/* Top controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <div className="flex items-center w-full md:w-1/2 gap-2">
          <div className="relative w-full">
            <Search className="absolute top-2.5 left-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Item"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="flex items-center gap-2 px-3 py-2 border rounded-md text-sm text-gray-700 hover:bg-gray-100">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="flex gap-3">
          <button
            className="bg-red-700 hover:bg-red-800 active:scale-95 transition-transform duration-150 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow"
            onClick={() => setShowAddModel(true)}
          >
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
        <div>
          Showing {(currentPage - 1) * ITEMS_PER_PAGE+1} to{' '}
          {Math.min(currentPage*ITEMS_PER_PAGE,totalItems)} of {totalItems} entries
          
        </div>
        <div>
          Page {currentPage} of {totalPages}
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
                  <th className="px-4 py-3">Located Section</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {items.length>0?(
                items.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.assetName}</td>
                    <td className="px-4 py-3">{item.assetId}</td>
                    <td className="px-4 py-3">{item.serialNumber}</td>
                    <td className="px-4 py-3">
                      {console.log('Date:', item.purchaseDate)}
                      {item.purchaseDate ? new Date(item.purchaseDate).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-4 py-3">{item.section}</td>
                    <td className="px-4 py-3">{item.quantity}</td>
                    <td className="px-4 py-3">
                      {item.price ? `₹${parseFloat(item.price).toFixed(2)}` : 'N/A'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-3 text-gray-600">
                        <Edit 
                          className="cursor-pointer hover:text-purple-600 transition-colors" 
                          size={18}
                          onClick={() => handleEdit(item)}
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
                          onClick={() => handleView(item)}
                          title="View"
                        />
                      </div>
                    </td>
                  </tr>
                ))
                ):(
                  <tr>
                    <td colSpan="8" className="text-center text-gray-500 py-6">
                      {searchTerm ? 'No matching records found.' : 'No items available.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination - Fixed */}
          {totalPages > 1 && (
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
                {getPageNumbers().map((page, idx) => (
                  page === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-2">...</span>
                  ) : (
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
                  )
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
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