import db from '../db.js'
import pool from '../config/db.js'

const period_start = '2026-11-16'
const period_end = '2026-11-30'

// Check orders in period
const [orders] = await db.query(
  `SELECT id, driver, qty, driver_commission, status, date 
   FROM orders 
   WHERE status = 'Delivered' AND date BETWEEN ? AND ?`,
  [period_start, period_end]
)
console.log('Delivered orders in period:')
console.log(orders.length ? orders : 'NONE')

// Check date format in orders table
const [allOrders] = await db.query('SELECT id, driver, date, status, driver_commission FROM orders')
console.log('\nAll orders (raw):')
allOrders.forEach(o => console.log(` Order #${o.id} | date: ${o.date} | driver: ${o.driver} | status: ${o.status} | commission: ${o.driver_commission}`))

// Check employees and their roles
const [emps] = await pool.query('SELECT e.id, e.name, e.emp_code, u.role FROM employees e LEFT JOIN users u ON u.employee_id = e.id')
console.log('\nEmployees with roles:')
emps.forEach(e => console.log(` ${e.emp_code} | ${e.name} | role: ${e.role}`))

process.exit(0)
