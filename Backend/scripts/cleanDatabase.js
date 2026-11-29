import pool from '../config/db.js'
import db from '../db.js'

console.log('Cleaning database — keeping admin account only...\n')

// 1. Delete all orders
await db.query('DELETE FROM orders')
await db.query('ALTER TABLE orders AUTO_INCREMENT = 1')
console.log('✅ orders — cleared')

// 2. Delete all customers
await db.query('DELETE FROM customers')
await db.query('ALTER TABLE customers AUTO_INCREMENT = 1')
console.log('✅ customers — cleared')

// 3. Delete all attendance
await pool.query('DELETE FROM attendance')
await pool.query('ALTER TABLE attendance AUTO_INCREMENT = 1')
console.log('✅ attendance — cleared')

// 4. Delete all notifications
await pool.query('DELETE FROM notifications')
await pool.query('ALTER TABLE notifications AUTO_INCREMENT = 1')
console.log('✅ notifications — cleared')

// 5. Delete all sales
await pool.query('DELETE FROM sales')
await pool.query('ALTER TABLE sales AUTO_INCREMENT = 1')
console.log('✅ sales — cleared')

// 6. Delete employees (not admin)
await pool.query('DELETE FROM employees')
await pool.query('ALTER TABLE employees AUTO_INCREMENT = 1')
console.log('✅ employees — cleared')

// 7. Delete drivers
await pool.query('DELETE FROM drivers')
await pool.query('ALTER TABLE drivers AUTO_INCREMENT = 1')
console.log('✅ drivers — cleared')

// 8. Delete users except admin
await pool.query("DELETE FROM users WHERE role != 'admin'")
console.log('✅ users — kept admin only')

// 9. Reset settings to defaults
await pool.query("DELETE FROM settings")
await pool.query("INSERT INTO settings (setting_key, setting_value) VALUES ('workdays', '26'), ('hours', '8'), ('start_time', '08:00'), ('total_deduction', '0')")
console.log('✅ settings — reset to defaults')

// Verify admin still exists
const [admins] = await pool.query("SELECT id, name, username, role FROM users WHERE role = 'admin'")
console.log('\n─────────────────────────')
console.log('Admin accounts remaining:')
admins.forEach(a => console.log(` - ${a.name} (${a.username})`))
console.log('─────────────────────────')
console.log('\nDatabase cleaned successfully!')

process.exit(0)
