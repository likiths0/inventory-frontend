import React from 'react';

const DeliveryChallanTemplate = ({ data }) => {
  // Format date as DD/MM/YYYY
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '10mm'
    }}>
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <h1 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' }}>DELIVERY CHALLAN</h1>
        <div>
          <p style={{ fontWeight: 'bold' }}>CEDLabs Pvt Ltd</p>
          <p>Reg Address: Second Floor, 1st Cross Siddaranenhavan</p>
          <p>Tel: 8.888084, Turnakun - 572103</p>
          <p>Corp Address: 1st Floor, M5, 3rd Cross, KSFC Industrial Area, BH Road, Turnakun - 572103</p>
          <p>Phone: 9908717610, Email: info@cedlabs.in</p>
          <p>844495323</p>
          <p>GSTIN: 29-Karnataka</p>
          <p>29AACC0786172</p>
        </div>
      </div>

      {/* Challan Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div>
          <p><strong>Challan No.:</strong> DC/25-26/{Math.floor(Math.random() * 100)}</p>
          <p><strong>Date:</strong> {formatDate(data.date)}</p>
          <p><strong>Place Of Supply:</strong> 29-Karnataka</p>
        </div>
      </div>

      <hr style={{ borderTop: '1px solid black', margin: '10px 0' }} />

      {/* Delivery To Section */}
      <div style={{ marginBottom: '15px' }}>
        <h2 style={{ fontWeight: 'bold', marginBottom: '5px' }}>DELIVERY CHALLAN FOR:</h2>
        <p style={{ fontWeight: 'bold' }}>{data.billTo}</p>
        <p style={{ whiteSpace: 'pre-line' }}>{data.billToAddress}</p>
        <p>Contact No.: {data.contactNo}</p>
        <p>GSTIN: {data.gstin}</p>
        <p>State: 29-Karnataka</p>
      </div>

      {/* Items Table */}
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse', 
        marginBottom: '15px',
        border: '1px solid black'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'left' }}>Name</th>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'left' }}>HSN/SAC</th>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'center' }}>Quantity</th>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'center' }}>Unit</th>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'right' }}>Price/Unit(Rs)</th>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'right' }}>Amount(Rs)</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid black', padding: '5px' }}>{item.name}</td>
              <td style={{ border: '1px solid black', padding: '5px' }}>{item.hsnSac || '84433250'}</td>
              <td style={{ border: '1px solid black', padding: '5px', textAlign: 'center' }}>{item.qty}</td>
              <td style={{ border: '1px solid black', padding: '5px', textAlign: 'center' }}>Nos</td>
              <td style={{ border: '1px solid black', padding: '5px', textAlign: 'right' }}>Rs {item.price.toFixed(2)}</td>
              <td style={{ border: '1px solid black', padding: '5px', textAlign: 'right' }}>Rs {item.amount.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td style={{ border: '1px solid black', padding: '5px', fontWeight: 'bold' }} colSpan="2">Total</td>
            <td style={{ border: '1px solid black', padding: '5px', textAlign: 'center', fontWeight: 'bold' }}>
              {data.items.reduce((sum, item) => sum + item.qty, 0)}
            </td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
            <td style={{ border: '1px solid black', padding: '5px', textAlign: 'right', fontWeight: 'bold' }}>Rs {data.totalAmount}</td>
          </tr>
        </tfoot>
      </table>

      {/* Amount in Words */}
      <div style={{ 
        marginBottom: '15px', 
        padding: '5px', 
        border: '1px solid black',
        backgroundColor: '#f0f0f0'
      }}>
        <p><strong>Delivery Challan Amount in Words:</strong> Rupees Zero Only</p>
      </div>

      {/* Bank Details */}
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse', 
        marginBottom: '15px',
        border: '1px solid black'
      }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '5px', textAlign: 'left' }} colSpan="2">Bank Details:</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: '1px solid black', padding: '5px' }}>Bank Name: CANARA BANK, ASHOK MAGAR BRANCH, TUMAKURU</td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
          </tr>
          <tr>
            <td style={{ border: '1px solid black', padding: '5px' }}>Bank Account No.: 5141214000076</td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
          </tr>
          <tr>
            <td style={{ border: '1px solid black', padding: '5px' }}>Bank IFSC code: CNRB0001960</td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
          </tr>
          <tr>
            <td style={{ border: '1px solid black', padding: '5px' }}>Account holders name: CEDLabs Pvt Ltd</td>
            <td style={{ border: '1px solid black', padding: '5px' }}></td>
          </tr>
        </tbody>
      </table>

      {/* Signature Section */}
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse',
        border: '1px solid black'
      }}>
        <tbody>
          <tr>
            <td style={{ 
              border: '1px solid black', 
              padding: '5px', 
              verticalAlign: 'top',
              width: '33%'
            }}>
              <p><strong>Received By:</strong></p>
              <p>Name:</p>
              <p>Date:</p>
              <p>Signature:</p>
            </td>
            <td style={{ 
              border: '1px solid black', 
              padding: '5px', 
              verticalAlign: 'top',
              width: '33%'
            }}>
              <p><strong>Delivered By:</strong></p>
              <p>Name:</p>
              <p>Comment:</p>
              <p>Date:</p>
            </td>
            <td style={{ 
              border: '1px solid black', 
              padding: '5px', 
              verticalAlign: 'top',
              width: '33%',
              textAlign: 'center'
            }}>
              <p>For CEDLabs Pvt Ltd:</p>
              <p style={{ marginTop: '30px' }}>Authorised Signatory</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

// Print function to use in your DeliveryChallan component
export const printDeliveryChallan = (data) => {
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Delivery Challan - ${data.challanNo}</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 12px; margin: 0; padding: 10mm; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid black; padding: 3px; }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          .text-left { text-align: left; }
          .font-bold { font-weight: bold; }
          .whitespace-pre-line { white-space: pre-line; }
          @page { margin: 10mm; }
        </style>
      </head>
      <body onload="window.print()">
        <div id="invoice-root"></div>
        <script>
          window.invoiceData = ${JSON.stringify(data)};
          window.onafterprint = function() {
            window.close();
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
};

export default DeliveryChallanTemplate;