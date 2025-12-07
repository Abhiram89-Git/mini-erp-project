import React from 'react';
import { useQuery } from 'react-query';
import { financeAPI, insightsAPI } from '../services/api';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, Loading, ErrorAlert } from '../components/Card';

const FinancialDashboard = () => {
  const { data: dashboard, isLoading: dashLoading } = useQuery('financeDashboard', financeAPI.getDashboard);
  const { data: balanceSheet, isLoading: bsLoading } = useQuery('balanceSheet', financeAPI.getBalanceSheet);
  const { data: incomeStatement, isLoading: isLoading } = useQuery('incomeStatement', financeAPI.getIncomeStatement);
  const { data: cashFlow, isLoading: cfLoading } = useQuery('cashFlow', financeAPI.getCashFlow);
  const { data: forecast, isLoading: fcLoading } = useQuery('cashFlowForecast', insightsAPI.getCashFlow);

  const isLoading = dashLoading || bsLoading || isLoading || cfLoading || fcLoading;

  if (isLoading) return <Loading />;

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Financial Dashboard</h1>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <h3 className="text-gray-600 text-sm font-semibold">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">${dashboard?.totalRevenue?.toLocaleString()}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 text-sm font-semibold">Total Receivable</h3>
          <p className="text-3xl font-bold text-blue-600">${dashboard?.totalReceivable?.toLocaleString()}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 text-sm font-semibold">Total Payable</h3>
          <p className="text-3xl font-bold text-orange-600">${dashboard?.totalPayable?.toLocaleString()}</p>
        </Card>
      </div>

      {/* Income Statement */}
      <Card title="Income Statement">
        <div className="space-y-4">
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Revenue</span>
            <span className="font-semibold text-green-600">${incomeStatement?.revenue?.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Expenses</span>
            <span className="font-semibold text-red-600">${incomeStatement?.expenses?.toLocaleString()}</span>
          </div>
          <div className="flex justify-between pt-2 border-t-2">
            <span className="font-bold text-lg">Net Income</span>
            <span className={`font-bold text-lg ${incomeStatement?.net_income >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${incomeStatement?.net_income?.toLocaleString()}
            </span>
          </div>
        </div>
      </Card>

      {/* Cash Flow Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Cash Flow Statement">
          <div className="space-y-4">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Cash Inflows</span>
              <span className="font-semibold text-green-600">${cashFlow?.cash_inflows?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Cash Outflows</span>
              <span className="font-semibold text-red-600">${cashFlow?.cash_outflows?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2 border-t-2">
              <span className="font-bold text-lg">Net Cash Flow</span>
              <span className={`font-bold text-lg ${cashFlow?.net_cash_flow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${cashFlow?.net_cash_flow?.toLocaleString()}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Cash Flow Forecast">
          <div className="space-y-4">
            <div className="flex justify-between border-b pb-2">
              <span>Average Monthly Flow</span>
              <span className="font-semibold">${forecast?.avg_monthly_flow?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span>Next Month Forecast</span>
              <span className="font-semibold text-blue-600">${forecast?.next_month_forecast?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2">
              <span>Confidence</span>
              <span className="font-semibold">{forecast?.confidence}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Balance Sheet */}
      <Card title="Balance Sheet by Account Type">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={balanceSheet || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="account_type" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value}`} />
            <Bar dataKey="balance" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default FinancialDashboard;