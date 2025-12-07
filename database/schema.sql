-- Create Database
CREATE DATABASE construction_erp;
\c construction_erp

-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'Project Manager',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects Table
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    budget DECIMAL(15, 2) NOT NULL,
    spent DECIMAL(15, 2) DEFAULT 0.00,
    progress DECIMAL(5, 2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'Active',
    project_manager_id INT REFERENCES users(id),
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vendors Table
CREATE TABLE vendors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    payment_terms VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Customers Table
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    credit_limit DECIMAL(15, 2),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Invoices Table
CREATE TABLE invoices (
    id SERIAL PRIMARY KEY,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id INT REFERENCES customers(id),
    vendor_id INT REFERENCES vendors(id),
    project_id INT REFERENCES projects(id),
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(50) DEFAULT 'Draft',
    due_date DATE,
    issue_date DATE DEFAULT CURRENT_DATE,
    payment_date DATE,
    description TEXT,
    created_by INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chart of Accounts (General Ledger)
CREATE TABLE accounts (
    id SERIAL PRIMARY KEY,
    account_code VARCHAR(50) UNIQUE NOT NULL,
    account_name VARCHAR(255) NOT NULL,
    account_type VARCHAR(50),
    balance DECIMAL(15, 2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Journal Entries
CREATE TABLE journal_entries (
    id SERIAL PRIMARY KEY,
    entry_date DATE DEFAULT CURRENT_DATE,
    description TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Draft',
    created_by INT REFERENCES users(id),
    approved_by INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Journal Entry Details (Line Items)
CREATE TABLE journal_entry_details (
    id SERIAL PRIMARY KEY,
    journal_entry_id INT REFERENCES journal_entries(id) ON DELETE CASCADE,
    account_id INT REFERENCES accounts(id),
    debit DECIMAL(15, 2) DEFAULT 0.00,
    credit DECIMAL(15, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments Table
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    invoice_id INT REFERENCES invoices(id),
    amount DECIMAL(15, 2) NOT NULL,
    payment_date DATE DEFAULT CURRENT_DATE,
    payment_method VARCHAR(50),
    reference_number VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Exchange Rates Table (Multi-Currency)
CREATE TABLE exchange_rates (
    id SERIAL PRIMARY KEY,
    from_currency VARCHAR(3),
    to_currency VARCHAR(3),
    rate DECIMAL(10, 6),
    effective_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Risk Logs Table
CREATE TABLE risk_logs (
    id SERIAL PRIMARY KEY,
    project_id INT REFERENCES projects(id),
    risk_score DECIMAL(5, 2),
    risk_level VARCHAR(50),
    factors JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Audit Logs Table
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    action VARCHAR(255),
    entity_type VARCHAR(100),
    entity_id INT,
    changes JSONB,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Data
INSERT INTO users (username, email, password_hash, role, first_name, last_name) VALUES
('admin', 'admin@constructionerp.com', '$2b$10$YourHashedPasswordHere', 'Admin', 'John', 'Doe'),
('finance_manager', 'finance@constructionerp.com', '$2b$10$YourHashedPasswordHere', 'Finance Manager', 'Jane', 'Smith'),
('project_manager', 'projects@constructionerp.com', '$2b$10$YourHashedPasswordHere', 'Project Manager', 'Mike', 'Johnson');

INSERT INTO accounts (account_code, account_name, account_type, balance) VALUES
('1000', 'Cash', 'Asset', 50000.00),
('1100', 'Accounts Receivable', 'Asset', 25000.00),
('2000', 'Accounts Payable', 'Liability', -15000.00),
('3000', 'Revenue', 'Equity', -100000.00),
('4000', 'Cost of Goods Sold', 'Expense', 60000.00);

INSERT INTO vendors (name, email, phone, address, city, country, payment_terms) VALUES
('BuildCorp Materials', 'sales@buildcorp.com', '555-0101', '123 Construction Ave', 'New York', 'USA', 'Net 30'),
('Steel Suppliers Inc', 'orders@steelsupply.com', '555-0102', '456 Industrial Blvd', 'Chicago', 'USA', 'Net 45');

INSERT INTO customers (name, email, phone, address, city, country, credit_limit) VALUES
('City Development LLC', 'contact@cityddev.com', '555-1001', '789 Main St', 'Boston', 'USA', 500000.00),
('Regional Builders Inc', 'accounts@regionalbuilders.com', '555-1002', '321 Builders Ln', 'Austin', 'USA', 350000.00);

INSERT INTO projects (name, description, budget, spent, progress, status, project_manager_id, start_date, end_date) VALUES
('Downtown Office Tower', 'Construction of 20-story office building', 5000000.00, 2500000.00, 50.00, 'Active', 3, '2024-01-15', '2025-12-31'),
('Residential Complex Phase 1', 'Multi-family residential project', 3500000.00, 1800000.00, 45.00, 'Active', 3, '2024-03-01', '2025-09-30'),
('Shopping Mall Renovation', 'Renovation and modernization', 2000000.00, 500000.00, 25.00, 'Planning', 3, '2024-06-01', '2025-06-30');

INSERT INTO invoices (invoice_number, customer_id, project_id, amount, currency, status, due_date, created_by) VALUES
('INV-001', 1, 1, 150000.00, 'USD', 'Paid', '2024-11-15', 1),
('INV-002', 1, 1, 200000.00, 'USD', 'Pending', '2024-12-15', 1),
('INV-003', 2, 2, 175000.00, 'USD', 'Overdue', '2024-11-01', 1);

INSERT INTO exchange_rates (from_currency, to_currency, rate) VALUES
('USD', 'EUR', 0.92),
('USD', 'GBP', 0.79),
('USD', 'INR', 83.12);