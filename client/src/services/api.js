import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// AUTH ENDPOINTS
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
};

// USERS ENDPOINTS
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  deactivate: (id) => api.put(`/users/${id}/deactivate`),
};

// FINANCE - ACCOUNTS ENDPOINTS
export const accountsAPI = {
  getAll: () => api.get('/finance/accounts'),
  getById: (id) => api.get(`/finance/accounts/${id}`),
  create: (data) => api.post('/finance/accounts', data),
  update: (id, data) => api.put(`/finance/accounts/${id}`, data),
  delete: (id) => api.delete(`/finance/accounts/${id}`),
};

// FINANCE - INVOICES ENDPOINTS
export const invoicesAPI = {
  getAll: () => api.get('/finance/invoices'),
  getById: (id) => api.get(`/finance/invoices/${id}`),
  create: (data) => api.post('/finance/invoices', data),
  update: (id, data) => api.put(`/finance/invoices/${id}`, data),
  updateStatus: (id, status) => api.put(`/finance/invoices/${id}/status`, { status }),
  delete: (id) => api.delete(`/finance/invoices/${id}`),
};

// FINANCE - JOURNAL ENTRIES ENDPOINTS
export const journalEntriesAPI = {
  getAll: () => api.get('/finance/journal-entries'),
  getById: (id) => api.get(`/finance/journal-entries/${id}`),
  create: (data) => api.post('/finance/journal-entries', data),
  update: (id, data) => api.put(`/finance/journal-entries/${id}`, data),
  approve: (id, approved_by) => api.put(`/finance/journal-entries/${id}/approve`, { approved_by }),
  delete: (id) => api.delete(`/finance/journal-entries/${id}`),
};

// FINANCE - PAYMENTS ENDPOINTS
export const paymentsAPI = {
  getAll: () => api.get('/finance/payments'),
  create: (data) => api.post('/finance/payments', data),
  update: (id, data) => api.put(`/finance/payments/${id}`, data),
  delete: (id) => api.delete(`/finance/payments/${id}`),
};

// FINANCE DASHBOARD ENDPOINTS
export const financeAPI = {
  getDashboard: () => api.get('/finance/dashboard'),
  getBalanceSheet: () => api.get('/finance/balance-sheet'),
  getIncomeStatement: () => api.get('/finance/income-statement'),
  getCashFlow: () => api.get('/finance/cash-flow'),
  getExchangeRates: () => api.get('/exchange-rates'),
  convertCurrency: (data) => api.post('/convert-currency', data),
};

// PROJECTS ENDPOINTS
export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  updateProgress: (id, data) => api.put(`/projects/${id}/progress`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

// VENDORS ENDPOINTS
export const vendorsAPI = {
  getAll: () => api.get('/vendors'),
  getById: (id) => api.get(`/vendors/${id}`),
  create: (data) => api.post('/vendors', data),
  update: (id, data) => api.put(`/vendors/${id}`, data),
  delete: (id) => api.delete(`/vendors/${id}`),
};

// CUSTOMERS ENDPOINTS
export const customersAPI = {
  getAll: () => api.get('/customers'),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post('/customers', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// INSIGHTS ENDPOINTS
export const insightsAPI = {
  getRisk: () => api.get('/insights/risk'),
  getCashFlow: () => api.get('/insights/cash-flow'),
  getProjectHealth: () => api.get('/insights/project-health'),
  getDelayedInvoices: () => api.get('/insights/delayed-invoices'),
  getBudgetAlerts: () => api.get('/insights/budget-alerts'),
};

export default api;
