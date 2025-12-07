import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [risks, setRisks] = useState([]);
  const [health, setHealth] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const financeRes = await axios.get('http://localhost:5000/api/finance/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const riskRes = await axios.get('http://localhost:5000/api/insights/risk', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const healthRes = await axios.get('http://localhost:5000/api/insights/project-health', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setStats(financeRes.data);
        setRisks(riskRes.data);
        setHealth(healthRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">${stats?.totalRevenue?.toLocaleString() || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Accounts Receivable</h3>
          <p className="text-3xl font-bold text-blue-600">${stats?.totalReceivable?.toLocaleString() || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Accounts Payable</h3>
          <p className="text-3xl font-bold text-orange-600">${stats?.totalPayable?.toLocaleString() || 0}</p>
        </div>
      </div>

      {/* Risk Assessment */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Project Risk Assessment</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Project</th>
                <th className="px-4 py-2 text-left">Risk Score</th>
                <th className="px-4 py-2 text-left">Risk Level</th>
                <th className="px-4 py-2 text-left">Progress</th>
                <th className="px-4 py-2 text-left">Budget Used</th>
              </tr>
            </thead>
            <tbody>
              {risks.map((risk) => (
                <tr key={risk.project_id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{risk.project_name}</td>
                  <td className="px-4 py-2 font-semibold">{risk.risk_score}</td>
                  <td className="px-4 py-2">
                    <span className={`px-3 py-1 rounded text-white ${
                      risk.risk_level === 'Critical' ? 'bg-red-600' :
                      risk.risk_level === 'High' ? 'bg-orange-600' :
                      risk.risk_level === 'Medium' ? 'bg-yellow-600' :
                      'bg-green-600'
                    }`}>
                      {risk.risk_level}
                    </span>
                  </td>
                  <td className="px-4 py-2">{risk.progress}%</td>
                  <td className="px-4 py-2">{risk.budget_utilization}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Project Health */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Project Health Status</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={health}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="progress" fill="#8884d8" />
            <Bar dataKey="budget_utilization" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;