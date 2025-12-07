import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { vendorsAPI } from '../services/api';
import { Card, Button, Loading, ErrorAlert } from '../components/Card';

const Vendors = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    payment_terms: '',
  });

  const { data: vendors, isLoading, error } = useQuery('vendors', vendorsAPI.getAll);

  const createMutation = useMutation(vendorsAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries('vendors');
      setShowForm(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: '',
        payment_terms: '',
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorAlert message="Failed to load vendors" />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Vendor Management</h1>
        <Button onClick={() => setShowForm(!showForm)}>+ New Vendor</Button>
      </div>

      {showForm && (
        <Card title="Add New Vendor">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Vendor Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Payment Terms (e.g., Net 30)"
              value={formData.payment_terms}
              onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <div className="flex gap-2">
              <Button type="submit" variant="success">Save Vendor</Button>
              <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      <Card title="Vendors List">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Phone</th>
                <th className="px-4 py-2 text-left">Payment Terms</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {vendors?.map((vendor) => (
                <tr key={vendor.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{vendor.name}</td>
                  <td className="px-4 py-2">{vendor.email}</td>
                  <td className="px-4 py-2">{vendor.phone}</td>
                  <td className="px-4 py-2">{vendor.payment_terms}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      vendor.status === 'active' ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {vendor.status}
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

export default Vendors;