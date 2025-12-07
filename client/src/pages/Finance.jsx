import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Finance = () => {
  const [invoices, setInvoices] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    invoice_number: '',
    customer_id: 1,
    project_id: 1,
    amount: 0,
    due_date: ''
  });
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const invRes = await axios.get('http://localhost:5000/api/finance/invoices', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const accRes = await axios.get('http://localhost:5000/api/finance/accounts', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setInvoices(invRes.data);
        setAccounts(accRes.data);
      } catch (error) {
        console.error('Error fetching finance data:', error);
      }
    };

    fetchData();
  }, [token]);

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/finance/invoices', 
        { ...newInvoice, created_by: user.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowInvoiceForm(false);
      setNewInvoice({ invoice_number: '', customer_id: 1, project_id: 1, amount: 0, due_date: '' });
      // Refetch invoices
      const res = await axios.get('http://localhost:5000/api/finance/invoices', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInvoices(res.data);
    } catch (error) {
      console.error('Error creating invoice:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Finance Management</h1>
        <button
          onClick={() => setShowInvoiceForm(!showInvoiceForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New Invoice
        </button>
      </div>

      {/* Chart of Accounts */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Chart of Accounts</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Account Code</th>
                <th className="px-4 py-2 text-left">Account Name</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 font-semibold">{account.account_code}</td>
                  <td className="px-4 py-2">{account.account_name}</td>
                  <td className="px-4 py-2">{account.account_type}</td>
                  <td className="px-4 py-2 text-right">${account.balance?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Form */}
      {showInvoiceForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Create New Invoice</h2>
          <form onSubmit={handleCreateInvoice} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={newInvoice.invoice_number}
                  onChange={(e) => setNewInvoice({ ...newInvoice, invoice_number: e.target.value })}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Amount</label>
                <input
                  type="number"
                  value={newInvoice.amount}
                  onChange={(e) => setNewInvoice({ ...newInvoice, amount: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Due Date</label>
                <input
                  type="date"
                  value={newInvoice.due_date}
                  onChange={(e) => setNewInvoice({ ...newInvoice, due_date: e.target.value })}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Create Invoice
            </button>
          </form>
        </div>
      )}

      {/* Invoices List */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Invoices</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Invoice #</th>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Project</th>
                <th className="px-4 py-2 text-right">Amount</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 font-semibold">{invoice.invoice_number}</td>
                  <td className="px-4 py-2">{invoice.customer_name || 'N/A'}</td>
                  <td className="px-4 py-2">{invoice.project_name || 'N/A'}</td>
                  <td className="px-4 py-2 text-right">${invoice.amount?.toLocaleString()}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      invoice.status === 'Paid' ? 'bg-green-600' :
                      invoice.status === 'Pending' ? 'bg-yellow-600' :
                      'bg-red-600'
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{invoice.due_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;