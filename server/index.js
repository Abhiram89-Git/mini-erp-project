const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authController = require('./controllers/authController');
const financeController = require('./controllers/financeController');
const projectController = require('./controllers/projectController');
const insightController = require('./controllers/insightController');
const userController = require('./controllers/userController');
const authMiddleware = require('./middleware/auth');

const app = express();

app.use(cors());
app.use(express.json());

// Auth Routes (Public)
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// Protected Routes
app.use('/api', authMiddleware);

// User Management
app.get('/api/users', userController.getAllUsers);
app.put('/api/users/:id/role', userController.updateUserRole);
app.put('/api/users/:id/deactivate', userController.deactivateUser);

// Finance Routes
app.get('/api/finance/accounts', financeController.getAccounts);
app.post('/api/finance/accounts', financeController.createAccount);
app.get('/api/finance/invoices', financeController.getInvoices);
app.post('/api/finance/invoices', financeController.createInvoice);
app.put('/api/finance/invoices/:id', financeController.updateInvoiceStatus);
app.get('/api/finance/dashboard', financeController.getFinancialDashboard);
app.get('/api/finance/balance-sheet', financeController.getBalanceSheet);

// Project Routes
app.get('/api/projects', projectController.getProjects);
app.post('/api/projects', projectController.createProject);
app.put('/api/projects/:id/progress', projectController.updateProjectProgress);

// AI Insights Routes
app.get('/api/insights/risk', insightController.calculateProjectRisk);
app.get('/api/insights/cash-flow', insightController.getCashFlowForecast);
app.get('/api/insights/project-health', insightController.getProjectHealth);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});