
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Import all controllers
const financeController = require('../controllers/financeController');
const projectController = require('../controllers/projectController');
const insightController = require('../controllers/insightController');
const userController = require('../controllers/userController');
const vendorController = require('../controllers/vendorController');
const customerController = require('../controllers/customerController');
const paymentController = require('../controllers/paymentController');

// Apply auth middleware to all routes in this router
router.use(authMiddleware);

// ===== USER MANAGEMENT ROUTES =====
router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.put('/users/:id/role', userController.updateUserRole);
router.put('/users/:id/deactivate', userController.deactivateUser);
router.delete('/users/:id', userController.deleteUser);

// ===== FINANCE ROUTES - ACCOUNTS =====
router.get('/finance/accounts', financeController.getAccounts);
router.get('/finance/accounts/:id', financeController.getAccountById);
router.post('/finance/accounts', financeController.createAccount);
router.put('/finance/accounts/:id', financeController.updateAccount);
router.delete('/finance/accounts/:id', financeController.deleteAccount);

// ===== FINANCE ROUTES - JOURNAL ENTRIES =====
router.get('/finance/journal-entries', financeController.getJournalEntries);
router.get('/finance/journal-entries/:id', financeController.getJournalEntryById);
router.post('/finance/journal-entries', financeController.createJournalEntry);
router.put('/finance/journal-entries/:id', financeController.updateJournalEntry);
router.put('/finance/journal-entries/:id/approve', financeController.approveJournalEntry);
router.delete('/finance/journal-entries/:id', financeController.deleteJournalEntry);

// ===== FINANCE ROUTES - INVOICES =====
router.get('/finance/invoices', financeController.getInvoices);
router.get('/finance/invoices/:id', financeController.getInvoiceById);
router.post('/finance/invoices', financeController.createInvoice);
router.put('/finance/invoices/:id', financeController.updateInvoice);
router.put('/finance/invoices/:id/status', financeController.updateInvoiceStatus);
router.delete('/finance/invoices/:id', financeController.deleteInvoice);

// ===== FINANCE ROUTES - PAYMENTS =====
router.get('/finance/payments', paymentController.getPayments);
router.post('/finance/payments', paymentController.createPayment);
router.put('/finance/payments/:id', paymentController.updatePayment);
router.delete('/finance/payments/:id', paymentController.deletePayment);

// ===== FINANCE DASHBOARD =====
router.get('/finance/dashboard', financeController.getFinancialDashboard);
router.get('/finance/balance-sheet', financeController.getBalanceSheet);
router.get('/finance/income-statement', financeController.getIncomeStatement);
router.get('/finance/cash-flow', financeController.getCashFlowStatement);

// ===== PROJECT ROUTES =====
router.get('/projects', projectController.getProjects);
router.get('/projects/:id', projectController.getProjectById);
router.post('/projects', projectController.createProject);
router.put('/projects/:id', projectController.updateProject);
router.put('/projects/:id/progress', projectController.updateProjectProgress);
router.delete('/projects/:id', projectController.deleteProject);

// ===== VENDOR ROUTES =====
router.get('/vendors', vendorController.getVendors);
router.get('/vendors/:id', vendorController.getVendorById);
router.post('/vendors', vendorController.createVendor);
router.put('/vendors/:id', vendorController.updateVendor);
router.delete('/vendors/:id', vendorController.deleteVendor);

// ===== CUSTOMER ROUTES =====
router.get('/customers', customerController.getCustomers);
router.get('/customers/:id', customerController.getCustomerById);
router.post('/customers', customerController.createCustomer);
router.put('/customers/:id', customerController.updateCustomer);
router.delete('/customers/:id', customerController.deleteCustomer);

// ===== AI INSIGHTS ROUTES =====
router.get('/insights/risk', insightController.calculateProjectRisk);
router.get('/insights/cash-flow', insightController.getCashFlowForecast);
router.get('/insights/project-health', insightController.getProjectHealth);
router.get('/insights/delayed-invoices', insightController.getDelayedInvoices);
router.get('/insights/budget-alerts', insightController.getBudgetAlerts);

// ===== EXCHANGE RATES =====
router.get('/exchange-rates', financeController.getExchangeRates);
router.post('/exchange-rates', financeController.createExchangeRate);
router.post('/convert-currency', financeController.convertCurrency);

module.exports = router;