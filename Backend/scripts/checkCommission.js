import pool from '../config/db.js'
import db from '../db.js'

// Check employees
const [employees] = await pool.query("SELECT id, emp_code, name FROM employees")
console.log('Employees:')
employees.forEach(e => console.log(` - ${e.emp_code} | ${e.name}`))

// Check delivered orders
const [orders] = await db.query("SELECT id, driver, qty, driver_commission, status, date FROM orders WHERE status = 'Delivered'")
console.log('\nDelivered orders:')
if (orders.length === 0) {
  console.log('  No delivered orders found.')
} else {
  orders.forEach(o => console.log(` - Order #${o.id} | driver: "${o.driver}" | qty: ${o.qty} | commission: ${o.driver_commission} | date: ${o.date}`))
}

// Check commission_per_gallon setting
const [settings] = await pool.query("SELECT * FROM settings WHERE setting_key = 'commission_per_gallon'")
console.log('\ncommission_per_gallon:', settings[0]?.setting_value || 'NOT SET')

process.exit(0)
