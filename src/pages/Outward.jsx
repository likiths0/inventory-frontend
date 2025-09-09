import { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Plus, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import React from 'react';

export default function Outward() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const initial = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(initial);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const ITEMS_PER_PAGE = 15;

  useEffect(() => {
    if (searchTerm) setSearchParams({ q: searchTerm });
    else setSearchParams({});
  }, [searchTerm, setSearchParams]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const resp = await fetch("http://localhost:8080/api/delivery-challans/outward");
      if (!resp.ok) throw new Error(await resp.text());
      const data = await resp.json();
      if (!data.success) throw new Error(data.message);
      // Ensure items have proper structure
      const processedItems = data.data.map(item => ({
        ...item,
        items: item.items || [],
        totalAmount: item.totalAmount || 0,
        status: item.status || "Pending",
        invoiceDate: item.invoiceDate || new Date().toISOString()
      }));
      setItems(processedItems);
    } catch (e) {
      console.error("Failed to fetch outward challans:", e);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

    const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return items.filter(item =>
      item.challanNo?.toLowerCase().includes(term) ||
      item.partyName?.toLowerCase().includes(term) ||
      item.items?.some(i => i.assetId?.toLowerCase().includes(term))
    );
  }, [items, searchTerm]);

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);  // Fixed by adding searchTerm to dependencies

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Pagination calculations
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentItems = filtered.slice(startIndex, endIndex);

  // Smart page number generation with ellipsis
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Always show first page
      pageNumbers.push(1);
      
      if (currentPage <= 3) {
        // Show pages 1, 2, 3, 4, ..., last
        for (let i = 2; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Show pages 1, ..., last-3, last-2, last-1, last
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        // Show pages 1, ..., current-1, current, current+1, ..., last
        pageNumbers.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  const toggle = id =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Clear expanded items when changing pages
      setExpanded({});
    }
  };

  const handleViewChallan = (challanId) => {
    navigate(`/main/deliverychallan/view/${challanId}`);
  };

  return (
    <div className="p-4 bg-white min-h-screen rounded-xl shadow">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <div className="flex items-center w-full md:w-1/2 gap-2">
          <div className="relative w-full">
            <Search className="absolute top-2.5 left-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by Challan No, Party Name or Asset ID..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border rounded-md hover:bg-gray-100">
            <Filter size={16} /> Filter
          </button>
        </div>
        <button
          className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          onClick={() => navigate("/main/deliverychallan")}
        >
          <Plus size={16} /> Create Outward Challan
        </button>
      </div>

      {/* Results Info */}
      <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
        <div>
          Showing {startIndex + 1} to {Math.min(endIndex, filtered.length)} of {filtered.length} entries
          {searchTerm && (
            <span className="ml-2 text-blue-600">
              (filtered from {items.length} total entries)
            </span>
          )}
        </div>
        <div>
          Page {currentPage} of {totalPages}
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading outward challans...</div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto border rounded-lg shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b">
                <tr>
                  <th className="px-4 py-3 text-left">Challan No</th>
                  <th className="px-4 py-3 text-left">Party Name</th>
                  <th className="px-4 py-3 text-left">Assets</th>
                  <th className="px-4 py-3 text-left">Challan Date</th>
                  <th className="px-4 py-3 text-right">Total</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {currentItems.map(challan => (
                  <React.Fragment key={challan.id || challan._id}>
                    <tr
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => toggle(challan.id || challan._id)}
                    >
                      <td className="px-4 py-3 text-left whitespace-nowrap">
                        <span className="font-medium">{challan.challanNo || "N/A"}</span>
                      </td>
                      <td className="px-4 py-3 text-left max-w-xs truncate">
                        {challan.partyName || "N/A"}
                      </td>
                      <td className="px-4 py-3 text-left whitespace-nowrap">
                        {challan.items[0]?.assetName || "N/A"}
                        {challan.items.length > 1 && (
                          <span className="text-xs text-gray-500"> (+{challan.items.length - 1} more)</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-left whitespace-nowrap">
                        {challan.invoiceDate ? new Date(challan.invoiceDate).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        ₹{(challan.totalAmount || 0).toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          challan.status === 'Paid' ? 'bg-green-100 text-green-800' :
                          challan.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {challan.status || "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <button 
                          className="text-blue-600 hover:text-blue-800 font-medium"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewChallan(challan.id || challan._id);
                          }}
                        >
                          View
                        </button>
                      </td>
                    </tr>

                    {/* Expanded details */}
                    {expanded[challan.id || challan._id] && (
                      <tr className="bg-gray-50">
                        <td colSpan={7} className="px-4 py-3">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Items Details</h4>
                              <ul className="space-y-2">
                                {challan.items.map((item, idx) => (
                                  <li key={idx} className="text-sm">
                                    <div><span className="font-medium">Name:</span> {item.assetName || "N/A"}</div>
                                    <div><span className="font-medium">ID:</span> {item.assetId || "N/A"}</div>
                                    <div><span className="font-medium">Qty:</span> {item.qty || 0}</div>
                                    <div><span className="font-medium">Price:</span> ₹{(item.price || 0).toFixed(2)}</div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Other Information</h4>
                              <div className="space-y-2 text-sm">
                                <div><span className="font-medium">Created At:</span> {new Date(challan.createdAt).toLocaleString()}</div>
                                <div><span className="font-medium">Notes:</span> {challan.notes || "None"}</div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
                {currentItems.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-6 text-gray-500">
                      {searchTerm ? 'No outward challans found matching your criteria.' : 'No outward challans available.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center mt-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
              </div>

              <div className="flex items-center gap-1">
                {getPageNumbers().map((pageNum, index) => (
                  <React.Fragment key={index}>
                    {pageNum === '...' ? (
                      <span className="px-3 py-2 text-gray-400">...</span>
                    ) : (
                      <button
                        onClick={() => handlePageChange(pageNum)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          currentPage === pageNum
                            ? 'bg-blue-600 text-white'
                            : 'border hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}