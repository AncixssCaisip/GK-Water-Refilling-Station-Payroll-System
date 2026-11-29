import pool from '../config/db.js'

// payroll_periods table — stores each computed payroll period
await pool.query(`
  CREATE TABLE IF NOT EXISTS payroll_periods (
    id           INT          AUTO_INCREMENT PRIMARY KEY,
    period_start DATE         NOT NULL,
    period_end   DATE         NOT NULL,
    total_payroll DECIMAL(12,2) NOT NULL DEFAULT 0,
    status       VARCHAR(20)  NOT NULL DEFAULT 'Pending',
    created_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    approved_at  DATETIME     DEFAULT NULL,
    UNIQUE KEY unique_period (period_start, period_end)
  )
`)
console.log('payroll_periods table: OK')

// payroll_items table — per-employee breakdown per period
await pool.query(`
  CREATE TABLE IF NOT EXISTS payroll_items (
    id            INT          AUTO_INCREMENT PRIMARY KEY,
    period_id     INT          NOT NULL,
    emp_code      VARCHAR(20)  NOT NULL,
    name          VARCHAR(100) NOT NULL,
    basic         DECIMAL(10,2) NOT NULL DEFAULT 0,
    allowance     DECIMAL(10,2) NOT NULL DEFAULT 0,
    commission    DECIMAL(10,2) NOT NULL DEFAULT 0,
    deduction     DECIMAL(10,2) NOT NULL DEFAULT 0,
    cash_advance  DECIMAL(10,2) NOT NULL DEFAULT 0,
    net           DECIMAL(10,2) NOT NULL DEFAULT 0,
    FOREIGN KEY (period_id) REFERENCES payroll_periods(id) ON DELETE CASCADE
  )
`)
console.log('payroll_items table: OK')

// cash_advances table
await pool.query(`
  CREATE TABLE IF NOT EXISTS cash_advances (
    id          INT          AUTO_INCREMENT PRIMARY KEY,
    employee_id INT          NOT NULL,
    amount      DECIMAL(10,2) NOT NULL,
    period_start DATE         NOT NULL,
    period_end   DATE         NOT NULL,
    note        VARCHAR(255) DEFAULT NULL,
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
  )
`)
console.log('cash_advances table: OK')

console.log('\nAll payroll tables created successfully!')
process.exit(0)
