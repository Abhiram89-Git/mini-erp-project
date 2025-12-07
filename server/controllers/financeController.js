const pool = require('../config/db');

// Chart of Accounts
exports.getAccounts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM accounts ORDER BY account_code');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAccount = async (req, res) => {
  try {
    const { account_code, account_name, account_type } = req.body;
    const result = await pool.query(
      'INSERT INTO accounts (account_code, account_name, account_type) VALUES ($1, $2, $3) RETURNING *',
      [account_code, account_name, account_type]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Invoices
exports.getInvoices = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT i.*, c.name as customer_name, p.name as project_name
      FROM invoices i
      LEFT JOIN customers c ON i.customer_id = c.id
      LEFT JOIN projects p ON i.project_id = p.id
      ORDER BY i.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createInvoice = async (req, res) => {
  try {
    const { invoice_number, customer_id, project_id, amount, currency, due_date, created_by } = req.body;
    const result = await pool.query(
      'INSERT INTO invoices (invoice_number, customer_id, project_id, amount, currency, due_date, created_by) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [invoice_number, customer_id, project_id, amount, currency, due_date, created_by]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await pool.query(
      'UPDATE invoices SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// General Ledger Summary
exports.getFinancialDashboard = async (req, res) => {
  try {
    const totalRevenue = await pool.query(
      'SELECT SUM(amount) as total FROM invoices WHERE status = \'Paid\''
    );
    const totalPayable = await pool.query(
      'SELECT SUM(amount) as total FROM invoices WHERE customer_id IS NULL AND status != \'Paid\''
    );
    const totalReceivable = await pool.query(
      'SELECT SUM(amount) as total FROM invoices WHERE customer_id IS NOT NULL AND status != \'Paid\''
    );

    res.json({
      totalRevenue: totalRevenue.rows[0].total || 0,
      totalPayable: totalPayable.rows[0].total || 0,
      totalReceivable: totalReceivable.rows[0].total || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Balance Sheet
exports.getBalanceSheet = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT account_type, SUM(balance) as balance
      FROM accounts
      GROUP BY account_type
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};