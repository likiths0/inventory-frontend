import { useState, useEffect } from "react";
import { Plus, Trash2, Printer, Loader2, Check } from "lucide-react";
import axios from 'axios';

export default function DeliveryChallan() {
  // Form states
  const [partyName, setPartyName] = useState("");
  const [billingName, setBillingName] = useState("");
  const [challanNo, setChallanNo] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [billingAddress, setBillingAddress] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  // Items state
  const [items, setItems] = useState([
    {
      id: 1,
      assetName: "",
      assetId: "",
      description: "",
      qty: "",
      price: "",
      discount: "",
      tax: "0%",
      unit: "None",
    }
  ]);

const amountToWords = (num) => {
  const singleDigits = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const doubleDigits = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tensMultiple = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const tensPower = ['', 'Thousand', 'Lakh', 'Crore'];

  const rupees = Math.floor(num);
  const paise = Math.round((num - rupees) * 100);

  if (num === 0) return 'Zero Rupees Only';

  function convertLessThanOneThousand(n) {
    if (n === 0) return '';
    let str = '';
    
    if (n >= 100) {
      str += singleDigits[Math.floor(n / 100)] + ' Hundred ';
      n %= 100;
    }
    
    if (n >= 20) {
      str += tensMultiple[Math.floor(n / 10)] + ' ';
      n %= 10;
    } else if (n >= 10) {
      str += doubleDigits[n - 10] + ' ';
      return str;
    }
    
    if (n > 0) {
      str += singleDigits[n] + ' ';
    }
    
    return str;
  }

  let rupeesStr = '';
  if (rupees === 0) {
    rupeesStr = 'Zero';
  } else {
    let count = 0;
    let n = rupees;
    
    while (n > 0) {
      const chunk = n % 100;
      if (chunk !== 0) {
        let chunkStr = convertLessThanOneThousand(chunk);
        if (count > 0) {
          chunkStr += tensPower[count] + ' ';
        }
        rupeesStr = chunkStr + rupeesStr;
      }
      n = Math.floor(n / 100);
      count = (count + 1) % 4;
    }
  }

  let paiseStr = '';
  if (paise > 0) {
    if (paise < 10) {
      paiseStr = singleDigits[paise] + ' Paise';
    } else if (paise < 20) {
      paiseStr = doubleDigits[paise - 10] + ' Paise';
    } else {
      const tens = Math.floor(paise / 10);
      const ones = paise % 10;
      paiseStr = tensMultiple[tens] + (ones > 0 ? ' ' + singleDigits[ones] : '') + ' Paise';
    }
  }

  let result = rupeesStr.trim() + ' Rupees';
  if (paiseStr) {
    result += ' and ' + paiseStr;
  }
  result += ' Only';

  return result.charAt(0).toUpperCase() + result.slice(1);
};


const resetForm = async () => {
  try {
    const newChallanNo = await generateUniqueChallanNo();
    
    setPartyName("");
    setBillingName("");
    setChallanNo(newChallanNo);
    setInvoiceDate(new Date().toISOString().slice(0, 10));
    setDueDate(new Date().toISOString().slice(0, 10));
    setBillingAddress("");
    setShippingAddress("");
    setNotes("");
    setItems([{
      id: 1,
      assetName: "",
      assetId: "",
      description: "",
      qty: "",
      price: "",
      discount: "",
      tax: "0%",
      unit: "None",
    }]);
  } catch (error) {
    console.error("Error resetting form:", error);
    // Fallback to simple reset without new challan number
    setChallanNo(`DC-${Date.now().toString().slice(-6)}`);
  }
};

  // Inventory search states
  const [availableAssets, setAvailableAssets] = useState([]);
  const [loadingAssets, setLoadingAssets] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [activeSearchRow, setActiveSearchRow] = useState(null);

  // Operation states
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isGeneratingInvoice, setIsGeneratingInvoice] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchInitialChallanNo();
    fetchAvailableAssets();
  }, []);

  const fetchAvailableAssets = async () => {
    setLoadingAssets(true);
    try {
      const response = await axios.get("http://localhost:8080/api/inward/available");
      setAvailableAssets(response.data.data || []);
    } catch (error) {
      console.error("Error fetching assets:", error);
      setSearchError("Failed to load available assets");
    } finally {
      setLoadingAssets(false);
    }
  };

  const fetchInitialChallanNo = async () => {
    try {
      const generatedNo = await generateUniqueChallanNo();
      setChallanNo(generatedNo);
    } catch (error) {
      console.error("Error generating challan number:", error);
      setChallanNo(`DC-${Date.now().toString().slice(-6)}`);
    }
  };

  const generateUniqueChallanNo = async () => {
    let valid = false;
    let generated;
    let attempts = 0;
    const maxAttempts = 5;
    
    while (!valid && attempts < maxAttempts) {
      attempts++;
      generated = `DC${new Date().getFullYear().toString().slice(-2)}-${Math.floor(Math.random() * 1000)}`;
      
      try {
        const response = await axios.get(
          `http://localhost:8080/api/challans/exists/${generated}`
        );
        if (response.data === false) valid = true;
      } catch (error) {
        valid = true;
        break;
      }
    }
    return generated;
  };

  // Inventory search
  const handleSearch = async (query, itemId) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    setSearchError(null);
    
    try {
      const response = await axios.get(
        "http://localhost:8080/api/inventory-operations/search",
        { params: { query } }
      );
      
      if (response.data.success) {
        setSearchResults(response.data.data);
        setActiveSearchRow(itemId);
      } else {
        setSearchError(response.data.message);
      }
    } catch (error) {
      setSearchError(error.response?.data?.message || "Error searching inventory");
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // Handle asset selection
  const handleAssetSelect = (itemId, asset) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        return { 
          ...item,
          assetId: asset.assetId,
          assetName: asset.assetName,
          price: asset.price || 0,
          description: asset.description || ""
        };
      }
      return item;
    }));
    setSearchResults([]);
    setActiveSearchRow(null);
  };

  // Item operations
  const handleAddRow = () => {
    setItems([
      ...items,
      {
        id: items.length + 1,
        assetName: "",
        assetId: "",
        description: "",
        qty: "",
        price: "",
        discount: "",
        tax: "0%",
        unit: "None",
      }
    ]);
  };

  const handleRemoveRow = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  // Calculations
  const calculateItemTotal = (item) => {
    const qty = Number(item.qty) || 0;
    const price = Number(item.price) || 0;
    const discount = Number(item.discount) || 0;
    const taxRate = Number(item.tax.replace('%', '')) || 0;

    const subtotal = qty * price;
    const discountAmount = subtotal * (discount / 100);
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * (taxRate / 100);
    
    return (taxableAmount + taxAmount).toFixed(2);
  };

  const calculateGrandTotal = () => {
    return items.reduce((total, item) => {
      return total + (parseFloat(calculateItemTotal(item)) || 0);
    }, 0).toFixed(2);
  };

  // Form validation
  const validateForm = () => {
    if (!partyName.trim()) {
      alert("Party Name is required");
      return false;
    }
    
    if (items.some(item => !item.assetName.trim() || !item.qty || !item.price)) {
      alert("All items must have at least Asset Name, Quantity and Price");
      return false;
    }
    
    for (const item of items) {
      const asset = availableAssets.find(a => a.assetId === item.assetId);
      if (asset && Number(item.qty) > Number(asset.quantity)) {
        alert(`Quantity for ${item.assetName} exceeds available quantity (${asset.quantity})`);
        return false;
      }
    }
    
    return true;
  };


const handleChallanSubmit = async ({ isDraft }) => {
  if (!validateForm()) return;

  if (isDraft) setIsSavingDraft(true);
  else setIsGeneratingInvoice(true);

  try {
    const preparedItems = items.map(item => ({
      assetName: item.assetName,
      assetId: item.assetId,
      hsnSac: item.hsnSac || '84433250', // Default HSN code
      description: item.description,
      qty: Number(item.qty) || 0,
      unit: item.unit || 'Nos', // Default unit
      price: Number(item.price) || 0,
      discount: Number(item.discount) || 0,
      tax: item.tax,
      amount: Number(calculateItemTotal(item)) || 0
    }));

    const totalAmount = parseFloat(calculateGrandTotal());

    const challanData = {
      challanNo: challanNo || `DC/25-26/${Math.floor(Math.random() * 100)}`,
      invoiceDate,
      dueDate,
      billingAddress,
      shippingAddress,
      partyName,
      billingName,
      items: preparedItems,
      totalAmount,
      notes,
      isDraft
    };

    const url = isDraft
      ? "http://localhost:8080/api/delivery-challans/save-draft"
      : "http://localhost:8080/api/delivery-challans";

    // First save the data
    await axios.post(url, challanData, {
      headers: { "Content-Type": "application/json" }
    });

    if (!isDraft) {
      // Deduct inventory
      await Promise.all(items.map(item => {
        if (item.assetId && item.qty > 0) {
          return axios.post(
            "http://localhost:8080/api/inventory-operations/deduct",
            null,
            { params: { assetId: item.assetId, quantity: item.qty } }
          );
        }
        return Promise.resolve();
      }));

// Generate invoice using iframe approach matching the provided design
const iframe = document.createElement('iframe');
iframe.style.display = 'none';
document.body.appendChild(iframe);

const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

iframeDoc.open();
iframeDoc.write(`
  <!DOCTYPE html>
  <html>
    <head>
      <title>Delivery Challan - ${challanData.challanNo}</title>
          <style>
  @page {
    size: A4;
    margin: 0;
    padding: 0;
  }
  
  body {
    font-family: Arial, sans-serif;
    font-size: 11px;
    margin: 0;
    padding: 0;
    line-height: 1.3;
    background-color: #ffffff;
    width: 210mm; /* A4 width */
    height: 297mm; /* A4 height */
  }
  
  .main-container {
    border: 2px solid #000000;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 5mm;
    box-sizing: border-box;
    page-break-after: avoid;
    page-break-inside: avoid;
  }
  
  table {
    border-collapse: collapse;
    width: 100%;
    page-break-inside: avoid;
  }
  
  .header-table td {
    border: 1.5px solid #333333;
    padding: 2mm;
    vertical-align: top;
  }
  
  .content-table td, 
  .content-table th {
    border: 1px solid #444444;
    padding: 2mm;
    vertical-align: top;
  }
  
  .title-row {
    background: #e8e8e8;
    text-align: center;
    font-weight: bold;
    font-size: 16px;
    border: 2px solid #333333;
    color: #333333;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  
  .items-header {
    background: #e0e0e0;
    font-weight: bold;
    text-align: center;
    border: 1.5px solid #333333;
  }
  
  .items-header th {
    border-right: 1.5px solid #333333;
    border-bottom: 2px solid #333333;
    padding: 3mm 1mm;
  }
  
  .items-row td {
    border-right: 1px solid #666666;
    border-bottom: 1px solid #cccccc;
    padding: 2mm 1mm;
  }
  
  .total-row {
    background-color: #f5f5f5;
    border: 2px solid #333333;
    font-weight: bold;
  }
  
  .amount-words {
    background: #e8e8e8;
    font-weight: bold;
    border: 1.5px solid #333333;
    padding: 3mm;
    margin: 2mm 0;
  }
  
  .bank-details {
    border: 1.5px solid #333333;
    padding: 3mm;
    margin: 2mm 0;
    background: #f8f8f8;
  }
  
  .signature-table {
    width: 100%;
    margin-top: 5mm;
  }
  
  .signature-table td {
    border-top: 1px solid #000;
    padding-top: 15mm;
    text-align: center;
    width: 33%;
  }
  
  /* Utility classes */
  .text-right { text-align: right; }
  .text-center { text-align: center; }
  .text-left { text-align: left; }
  .font-bold { font-weight: bold; }
  
  /* Print-specific adjustments */
  @media print {
    body {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
    }
    .main-container {
      border: none;
      padding: 5mm;
      margin: 0;
    }
    .no-print {
      display: none;
    }
  }
</style>
    </head>
    <body>
      <div class="main-container">
        <!-- Title Row -->
        <table>
          <tr>
            <td class="title-row" style="padding: 10px;">
              Delivery Challan
            </td>
          </tr>
        </table>
        
        <!-- Header Section -->
        <table class="header-table">
          <tr>
            <td class="company-info" style="width: 50%;">
            <img src="/CedLogo_Nb.png" alt="CEDLabs Logo" style="max-width: 100px; max-height: 80px;" /><br>
              <strong>CEDLabs Pvt Ltd</strong><br>
              Reg Address: Second Floor,1st Cross Siddharameshwara<br>
              Ext, Basavanki,Tumakuru-572103<br>
              Corp Address: 1st Floor, M5, 3rd Cross, KSFC Industrial<br>
              Area, BH Road, Tumakuru - 572103<br><br>
              Phone: <strong>9902717610</strong> | Email: <strong>info@cedlabs.in</strong><br>
              <strong>9844495123</strong><br><br>
              GSTIN:<strong>29AAICC0786E1ZJ </strong> | <strong>State: 29-Karnataka</strong><br>
            </td>
            <td class="challan-info" style="width: 30%;">
              Challan No.: <strong>${challanData.challanNo}</strong><br>
              Date: <strong>${new Date(challanData.invoiceDate).toLocaleDateString('en-IN')}</strong><br>
              Place Of Supply: <strong>29-Karnataka</strong>
            </td>
          </tr>
        </table>
        
        <!-- Delivery Information -->
        <table class="content-table">
          <tr>
            <td style="width: 50%; padding: 8px;">
              <strong>Delivery Challan For:</strong><br>
              <strong>${challanData.billingName}</strong><br><br>
              ${challanData.billingAddress}<br><br>
            </td>
            <td style="width: 50%; padding: 8px;">
              <strong>Ship To:</strong><br>
              ${challanData.shippingAddress}<br><br>
            </td>
          </tr>
        </table>
        
        <!-- Items Table -->
        <table class="content-table">
          <thead>
            <tr class="items-header">
              <th style="width: 35%;">Item name</th>
              <th style="width: 15%;">HSN/ SAC</th>
              <th style="width: 10%;">Quantity</th>
              <th style="width: 10%;">Unit</th>
              <th style="width: 15%;">Price/ Unit(Rs)</th>
              <th style="width: 15%;">Amount(Rs)</th>
            </tr>
          </thead>
          <tbody>
            ${challanData.items.map((item, index) => `
              <tr class="items-row" style="${index % 2 === 0 ? 'background-color: #fafafa;' : 'background-color: white;'}">
                <td style="padding: 6px; border-right: 1px solid #666;">${item.assetName}</td>
                <td style="text-align: center; border-right: 1px solid #666;">${item.assetId || '84433250'}</td>
                <td style="text-align: center; border-right: 1px solid #666;">${item.qty}</td>
                <td style="text-align: center; border-right: 1px solid #666;">${item.unit}</td>
                <td style="text-align: right; border-right: 1px solid #666;">Rs ${parseFloat(item.price || 0).toFixed(2)}</td>
                <td style="text-align: right;">Rs ${parseFloat(item.amount || 0).toFixed(2)}</td>
              </tr>
            `).join('')}
            
            <!-- Empty rows for spacing if needed -->
            ${Array(Math.max(0, 3 - challanData.items.length)).fill().map(() => `
              <tr>
                <td style="height: 25px;">&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr class="total-row">
              <td colspan="2" class="text-center" style="background-color: #e8e8e8;">Total</td>
              <td class="text-center" style="background-color: #e8e8e8;">
                ${challanData.items.reduce((sum, item) => sum + parseInt(item.qty || 0), 0)}
              </td>
              <td style="background-color: #e8e8e8;"></td>
              <td style="background-color: #e8e8e8;"></td>
              <td class="text-right" style="background-color: #e8e8e8;">Rs ${parseFloat(challanData.totalAmount || 0).toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
        
        <!-- Total and Amount in Words -->
        <table class="content-table">
          <tr>
            <td style="width: 70%; font-weight: bold;">Total</td>
            <td style="width: 30%; text-align: right; font-weight: bold;">
              Rs ${parseFloat(challanData.totalAmount || 0).toFixed(2)}
            </td>
          </tr>
          <tr>
            <td class="amount-words" colspan="2" style="padding: 8px;">
              <strong>Delivery Challan Amount in Words</strong>
              <div style="text-align: right; margin-top: 5px;">${amountToWords(challanData.totalAmount)}</div>
            </td>
          </tr>
        </table>
        
        <!-- Bank Details -->
        <table class="content-table">
          <tr>
            <td class="bank-details-header" style="padding: 8px;" colspan="2">
              Bank Details:
            </td>
          </tr>
          <tr>
            <td class="bank-details-content" colspan="2" style="padding: 10px;">
              Bank Name: <strong>CANARA BANK, ASHOK NAGAR BRANCH, TUMAKURU</strong><br>
              Bank Account No.: <strong>5141214000076</strong><br>
              Bank IFSC code: <strong>CNRB0001960</strong><br>
              Account holder's name: <strong>CEDLabs Pvt Ltd</strong>
            </td>
          </tr>
        </table>
        
        <!-- Signature Section -->
        <table class="content-table signature-section">
          <tr>
            <td style="width: 33%; padding: 10px; height: 80px;">
              <div style="background-color: #f0f0f0; padding: 3px; margin-bottom: 5px; border: 1px solid #ccc;">
                <strong>Received By:</strong>
              </div>
              Name:<br>
              Comment:<br>
              Date:<br>
              Signature:
            </td>
            <td style="width: 33%; padding: 10px; height: 80px;">
              <div style="background-color: #f0f0f0; padding: 3px; margin-bottom: 5px; border: 1px solid #ccc;">
                <strong>Delivered By:</strong>
              </div>
              Name:<br>
              Comment:<br>
              Date:<br>
              Signature:
            </td>
            <td style="width: 34%; padding: 10px; height: 80px; text-align: center;">
              <div style="background-color: #f0f0f0; padding: 3px; margin-bottom: 5px; border: 1px solid #ccc;">
                <strong>For CEDLabs Pvt Ltd:</strong>
              </div>
              <br><br>
              Authorised Signatory
            </td>
          </tr>
        </table>
      </div>
      
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
            setTimeout(function() {
              window.close();
            }, 1000);
          }, 500);
        };
      </script>
    </body>
  </html>
`);
iframeDoc.close();
        

      // Reset form after successful invoice generation
      resetForm();
      alert("Invoice generated and inventory updated successfully!");
    } else {
      setIsSaved(true);
      alert("Draft saved successfully!");
    }

  } catch (error) {
    console.error("Error:", error);
    alert(`Error: ${error.response?.data?.message || error.message}`);
  } finally {
    if (isDraft) setIsSavingDraft(false);
    else setIsGeneratingInvoice(false);
  }
};

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="max-w-8xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-sky-700 px-2 py-4">
          <h1 className="text-xl font-semibold text-white">Delivery Challan</h1>
        </div>

        {/* Form Content */}
        <div className="p-4">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Party Name*</label>
                <input 
                  type="text" 
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter party Name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Billing Name (Optional)</label>
                <input 
                  type="text" 
                  value={billingName}
                  onChange={(e) => setBillingName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Billing name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Billing Address</label>
                <textarea
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  style={{ height: '100px' }}
                  value={billingAddress}
                  onChange={(e) => setBillingAddress(e.target.value)}
                  placeholder="Enter billing address"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Challan No.</label>
                  <input 
                    type="text" 
                    value={challanNo} 
                    readOnly 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-gray-100" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Date</label>
                  <input 
                    type="date" 
                    value={invoiceDate} 
                    onChange={(e) => setInvoiceDate(e.target.value)} 
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Address</label>
                <textarea
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  style={{ height: '100px' }}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Enter shipping address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={dueDate} 
                  onChange={(e) => setDueDate(e.target.value)} 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                />
              </div>
            </div>
          </div>

          {/* Item Table */}
          <div className="overflow-x-auto border rounded-md mb-6">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b text-gray-600">
                <tr>
                  <th className="px-2 py-2">ITEM</th>
                  <th>ASSET NAME</th>
                  <th>ASSET ID</th>
                  <th>DESCRIPTION</th>
                  <th>QTY</th>
                  <th>UNIT</th>
                  <th>PRICE/UNIT</th>
                  <th>DISCOUNT</th>
                  <th>TAX</th>
                  <th>AMOUNT</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id} className="text-center border-b">
                    <td>{index + 1}</td>
                    <td>
                      <div className="relative">
                        <input
                          type="text"
                          className="border px-2 py-1 w-full"
                          value={item.assetName}
                          onChange={(e) => {
                            handleItemChange(item.id, 'assetName', e.target.value);
                            setSearchTerm(e.target.value);
                            handleSearch(e.target.value, item.id);
                          }}
                          onFocus={() => setActiveSearchRow(item.id)}
                          placeholder="Search asset..."
                        />
                        
                        {activeSearchRow === item.id && searchResults.length > 0 && (
                          <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                            {searchLoading ? (
                              <li className="px-4 py-2 text-gray-500">Loading...</li>
                            ) : searchResults.map(asset => (
                              <li
                                key={asset.assetId}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => handleAssetSelect(item.id, asset)}
                              >
                                {asset.assetName} ({asset.assetId}) - Available: {asset.quantity}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </td>
                    <td>
                      <input 
                        type="text" 
                        className="border px-2 py-1 w-full" 
                        value={item.assetId || ''}
                        onChange={(e) => handleItemChange(item.id, 'assetId', e.target.value)}
                        readOnly
                      />
                    </td>
                    <td>
                      <input 
                        type="text" 
                        className="border px-2 py-1 w-full" 
                        value={item.description} 
                        onChange={(e) => handleItemChange(item.id, 'description', e.target.value)} 
                      />
                    </td>
                    <td>
                      <input 
                        type="number" 
                        min="0"
                        step="1"
                        className="border px-2 py-1 w-full" 
                        value={item.qty} 
                        onChange={(e) => handleItemChange(item.id, 'qty', e.target.value)} 
                      />
                    </td>
                    <td>
                      <select 
                        className="border px-2 py-1 w-full" 
                        value={item.unit} 
                        onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                      >
                        <option>None</option>
                        <option>Pcs</option>
                        <option>Kg</option>
                        <option>Ltr</option>
                      </select>
                    </td>
                    <td>
                      <input 
                        type="number" 
                        className="border px-2 py-1 w-full" 
                        value={item.price} 
                        onChange={(e) => handleItemChange(item.id, 'price', e.target.value)} 
                      />
                    </td>
                    <td>
                      <input 
                        type="number" 
                        className="border px-2 py-1 w-full" 
                        value={item.discount} 
                        onChange={(e) => handleItemChange(item.id, 'discount', e.target.value)} 
                      />
                    </td>
                    <td>
                      <select 
                        className="border px-2 py-1 w-full" 
                        value={item.tax} 
                        onChange={(e) => handleItemChange(item.id, 'tax', e.target.value)}
                      >
                        <option>0%</option>
                        <option>2%</option>
                        <option>10%</option>
                        <option>14%</option>
                        <option>18%</option>
                      </select>
                    </td>
                    <td className="font-medium">{calculateItemTotal(item)}</td>
                    <td>
                      {items.length > 1 && (
                        <button 
                          onClick={() => handleRemoveRow(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 border-t">
                  <td colSpan="9" className="text-right pr-4 py-2 font-medium">Total Amount:</td>
                  <td className="text-center font-medium py-2">{calculateGrandTotal()}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
            <button 
              onClick={handleAddRow} 
              className="flex items-center gap-2 px-4 py-2 mt-2 border text-sm rounded-md text-gray-700 hover:bg-gray-100"
            >
              <Plus size={16} /> Add Row
            </button>
          </div>

          {/* Description */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter any additional notes or description here..." 
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="w-full md:w-1/2">
              {/* Empty space for alignment */}
            </div>
            
            <div className="flex space-x-4 mt-6">
              <button
                className={`px-6 py-2 ${
                  isSaved || isSavingDraft 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-yellow-500 hover:bg-yellow-600'
                } text-white font-bold rounded-md shadow-sm transition-colors flex items-center`}
                onClick={()=> handleChallanSubmit({isDraft:true})}
                disabled={isSaved || isSavingDraft}
              >
                {isSavingDraft ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Saving...
                  </>
                ) : isSaved ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Draft Saved
                  </>
                ) : (
                  "Save Draft"
                )}
              </button>
              
              <button
                className={`px-6 py-2 ${
                  isGeneratingInvoice 
                    ? 'bg-green-700 cursor-wait' 
                    : 'bg-green-600 hover:bg-green-700'
                } text-white font-bold rounded-md shadow-sm transition-colors flex items-center`}
                onClick={()=> handleChallanSubmit({isDraft:false})}
                disabled={isGeneratingInvoice}
              >
                {isGeneratingInvoice ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Printer className="h-4 w-4 mr-2" />
                    Generate Invoice
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}