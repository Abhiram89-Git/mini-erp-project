import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { customersAPI } from '../services/api';
import { Card, Button, Loading, ErrorAlert } from '../components/Card';

const Customers = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    credit_limit: 0,
  });

  const { data: customers, isLoading, error } = useQuery('customers', customersAPI.getAll);

  const createMutation = useMutation(customersAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries('customers');
      setShowForm(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: '',
        credit_limit: 0,
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorAlert message="Failed to load customers" />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Customer Management</h1>
        <Button onClick={() => setShowForm(!showForm)}>+ New Customer</Button>
      </div>

      {showForm && (
        <Card title="Add New Customer">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Customer Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="number"
              placeholder="Credit Limit"
              value={formData.credit_limit}
              onChange={(e) => setFormData({ ...formData, credit_limit: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border rounded"
            />
            <div className="flex gap-2">
              <Button type="submit" variant="success">Save Customer</Button>
              <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      <Card title="Customers List">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Credit Limit</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers?.map((customer) => (
                <tr key={customer.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{customer.name}</td>
                  <td className="px-4 py-2">{customer.email}</td>
                  <td className="px-4 py-2">${customer.credit_limit?.toLocaleString()}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      customer.status === 'active' ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Customers;