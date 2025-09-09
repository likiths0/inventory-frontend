import { X, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';




export default function AddItemModel({ onClose, onItemAdded }) {
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  

  
  const [formData, setFormData] = useState({
    category: "",
    serialNumber: "",
    price: "",
    warrantyExpire: "",
    assetName: "",
    assetId: "",
    purchaseDate: "",
    vendor: "",
    section: "",
    description: "",
    quantity: 1 // Initialize with quantity
  });

  const incrementQty = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    setFormData(prev => ({ ...prev, quantity: newQty }));
  };

  const decrementQty = () => {
    const newQty = quantity > 1 ? quantity - 1 : 1;
    setQuantity(newQty);
    setFormData(prev => ({ ...prev, quantity: newQty }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (e) => {
    const value = Math.max(1, parseInt(e.target.value) || 1);
    setQuantity(value);
    setFormData(prev => ({ ...prev, quantity: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (isSubmitting) return;
  setIsSubmitting(true);
  setError(null);
  setSuccessMessage(null); // clear any previous message
  try {
    const submissionData = {
      ...formData,
      price: parseFloat(formData.price),
      purchaseDate: formData.purchaseDate ? new Date(formData.purchaseDate).toISOString() : null,
      warrantyExpire: formData.warrantyExpire || null,
      vendor: formData.vendor || null,
    };
    const response = await fetch('http://localhost:8080/api/inward', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(submissionData),
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to add item');
    }
    toast.success("Item successfully added!", {
    position: "top-right",
    autoClose: 1500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: false,
    progress: undefined,
  });

    setFormData({
      category: "",
      serialNumber: "",
      price: "",
      warrantyExpire: "",
      assetName: "",
      assetId: "",
      purchaseDate: "",
      vendor: "",
      section: "",
      description: "",
      quantity: 1,
    });
    setQuantity(1);
    onItemAdded();

    setTimeout(() => {
      setSuccessMessage(null);
      onClose(); // close the modal
    }, 1200);
  } catch (error) {
    console.error("Error adding item:", error);
    setError(error.message || 'An error occurred while adding the item');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center px-4 py-8">
      <div className="bg-sky-700 w-full max-w-6xl h-[90vh] rounded-xl shadow-2xl relative flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-sky-700 z-10 rounded-t-3xl">
          <h2 className="text-2xl font-serif text-white">Add New Item</h2>
          <button 
            onClick={onClose} 
            className="text-white hover:text-red-600 transition"
            disabled={isSubmitting}
          >
            <X />
          </button>
        </div>

        {/* Form */}
        <div className="overflow-y-auto px-6 pb-8 pt-4 flex-1 bg-gray-50">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* Column 1 */}
            <div className="space-y-4">
              <label className="block">
                <span className="font-medium text-gray-700">Category <span className="text-red-500">*</span></span>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                >
                  <option value="">Choose Category</option>
                  <option value="IT">IT</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="General">General</option>
                </select>
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Serial Number <span className="text-red-500">*</span></span>
                <input
                  type="text"
                  name="serialNumber"
                  value={formData.serialNumber}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Price (₹) <span className="text-red-500">*</span></span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Warranty Expire</span>
                <input
                  type="date"
                  name="warrantyExpire"
                  value={formData.warrantyExpire}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <label className="block">
                <span className="font-medium text-gray-700">Asset Name <span className="text-red-500">*</span></span>
                <input
                  type="text"
                  name="assetName"
                  value={formData.assetName}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Asset ID <span className="text-red-500">*</span></span>
                <input
                  type="text"
                  name="assetId"
                  value={formData.assetId}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Date of Purchase <span className="text-red-500">*</span></span>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Vendor</span>
                <input
                  type="text"
                  name="vendor"
                  value={formData.vendor}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              <label className="block">
                <span className="font-medium text-gray-700">Section / Location <span className="text-red-500">*</span></span>
                <input
                  type="text"
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2"
                />
              </label>

              {/* Quantity Controls */}
              <label className="block">
                <span className="font-medium text-gray-700">Quantity <span className="text-red-500">*</span></span>
                <div className="flex items-center gap-2 mt-1">
                  <button 
                    type="button" 
                    onClick={decrementQty} 
                    disabled={isSubmitting}
                    className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="w-20 text-center border rounded-xl p-2"
                    min="1"
                    required
                    disabled={isSubmitting}
                  />
                  <button 
                    type="button" 
                    onClick={incrementQty} 
                    disabled={isSubmitting}
                    className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </label>
            </div>

            {/* Description Field */}
            <div className="col-span-2">
              <label className="block">
                <span className="font-medium text-gray-700">Description <span className="text-red-500">*</span></span>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="mt-1 w-full border rounded-xl p-2 h-24"
                  placeholder="Input description..."
                />
              </label>
            </div>

            {/* Footer Buttons */}
            <div className="col-span-2 flex justify-center gap-4 pt-6">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-lg shadow text-white ${
                  isSubmitting 
                    ? "bg-gray-500 cursor-not-allowed" 
                    : "bg-red-700 hover:bg-red-800"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white"  fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding...
                  </span>
                ) : "Add Item"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
    
  );
}