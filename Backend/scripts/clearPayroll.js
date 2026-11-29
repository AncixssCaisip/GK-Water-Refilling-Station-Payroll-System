import pool from '../config/db.js'

await pool.query('DELETE FROM payroll_items')
await pool.query('DELETE FROM payroll_periods')
await pool.query('ALTER TABLE payroll_items AUTO_INCREMENT = 1')
await pool.query('ALTER TABLE payroll_periods AUTO_INCREMENT = 1')
console.log('Payroll history cleared.')
process.exit(0)
