import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { journalEntriesAPI, accountsAPI } from '../services/api';
import { Card, Button, Loading, ErrorAlert } from '../components/Card';

const JournalEntries = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    entry_date: new Date().toISOString().split('T')[0],
    details: [{ account_id: '', debit: 0, credit: 0 }],
  });

  const { data: entries, isLoading, error } = useQuery('journalEntries', journalEntriesAPI.getAll);
  const { data: accounts } = useQuery('accounts', accountsAPI.getAll);

  const createMutation = useMutation(journalEntriesAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries('journalEntries');
      setShowForm(false);
      setFormData({
        description: '',
        entry_date: new Date().toISOString().split('T')[0],
        details: [{ account_id: '', debit: 0, credit: 0 }],
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalDebit = formData.details.reduce((sum, d) => sum + (parseFloat(d.debit) || 0), 0);
    const totalCredit = formData.details.reduce((sum, d) => sum + (parseFloat(d.credit) || 0), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      alert('Debits and Credits must balance!');
      return;
    }

    createMutation.mutate({
      ...formData,
      created_by: JSON.parse(localStorage.getItem('user')).id,
    });
  };

  const handleDetailChange = (idx, field, value) => {
    const newDetails = [...formData.details];
    newDetails[idx] = { ...newDetails[idx], [field]: value };
    setFormData({ ...formData, details: newDetails });
  };

  const addDetail = () => {
    setFormData({
      ...formData,
      details: [...formData.details, { account_id: '', debit: 0, credit: 0 }],
    });
  };

  const removeDetail = (idx) => {
    setFormData({
      ...formData,
      details: formData.details.filter((_, i) => i !== idx),
    });
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorAlert message="Failed to load journal entries" />;

  const totalDebit = formData.details.reduce((sum, d) => sum + (parseFloat(d.debit) || 0), 0);
  const totalCredit = formData.details.reduce((sum, d) => sum + (parseFloat(d.credit) || 0), 0);
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Journal Entries</h1>
        <Button onClick={() => setShowForm(!showForm)}>+ New Entry</Button>
      </div>

      {showForm && (
        <Card title="Create Journal Entry">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <input
                type="text"
                placeholder="Entry description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Entry Date</label>
              <input
                type="date"
                value={formData.entry_date}
                onChange={(e) => setFormData({ ...formData, entry_date: e.target.value })}
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Transactions</label>
              <div className="space-y-3 border p-4 rounded bg-gray-50">
                {formData.details.map((detail, idx) => (
                  <div key={idx} className="flex gap-2 items-end">
                    <select
                      value={detail.account_id}
                      onChange={(e) => handleDetailChange(idx, 'account_id', parseInt(e.target.value))}
                      className="flex-1 px-4 py-2 border rounded"
                      required
                    >
                      <option value="">Select Account</option>
                      {accounts?.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.account_code} - {acc.account_name}
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      placeholder="Debit"
                      value={detail.debit || 0}
                      onChange={(e) => handleDetailChange(idx, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-32 px-4 py-2 border rounded"
                      step="0.01"
                      min="0"
                    />

                    <input
                      type="number"
                      placeholder="Credit"
                      value={detail.credit || 0}
                      onChange={(e) => handleDetailChange(idx, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-32 px-4 py-2 border rounded"
                      step="0.01"
                      min="0"
                    />

                    <Button
                      type="button"
                      variant="danger"
                      onClick={() => removeDetail(idx)}
                      className="px-3"
                    >
                      Remove
                    </Button>
                  </div>
                ))}

                <div className="border-t pt-3 flex justify-between font-semibold">
                  <span>Totals:</span>
                  <span className={totalDebit.toFixed(2)}>Debit: ${totalDebit.toFixed(2)}</span>
                  <span className={totalCredit.toFixed(2)}>Credit: ${totalCredit.toFixed(2)}</span>
                  <span className={isBalanced ? 'text-green-600' : 'text-red-600'}>
                    {isBalanced ? '✓ Balanced' : '✗ Unbalanced'}
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={addDetail}
                className="mt-2 w-full"
              >
                + Add Line Item
              </Button>
            </div>

            <div className="flex gap-2">
              <Button type="submit" variant="success" disabled={!isBalanced}>
                Save Entry
              </Button>
              <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card title="Journal Entries List">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-left">Created By</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Approved By</th>
              </tr>
            </thead>
            <tbody>
              {entries?.map((entry) => (
                <tr key={entry.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{entry.entry_date}</td>
                  <td className="px-4 py-2">{entry.description}</td>
                  <td className="px-4 py-2">{entry.created_by_user}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      entry.status === 'Approved' ? 'bg-green-600' : 'bg-yellow-600'
                    }`}>
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{entry.approved_by_user || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default JournalEntries;