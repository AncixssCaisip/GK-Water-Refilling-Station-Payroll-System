import pool from '../config/db.js'
import db from '../db.js'
import { hashPassword } from '../utils/password.js'

// 1. Create drivers table
await pool.query(`
  CREATE TABLE IF NOT EXISTS drivers (
    id         INT          AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    emp_code   VARCHAR(20)  DEFAULT NULL,
    position   VARCHAR(100) NOT NULL DEFAULT 'Driver',
    phone      VARCHAR(20)  DEFAULT NULL,
    address    TEXT         DEFAULT NULL,
    email      VARCHAR(100) DEFAULT NULL,
    photo      LONGTEXT     DEFAULT NULL,
    status     VARCHAR(20)  NOT NULL DEFAULT 'Available',
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
  )
`)
console.log('drivers table: OK')

// 2. Add driver_id and customer_name to orders table
await db.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS driver_id INT DEFAULT NULL')
await db.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_name VARCHAR(100) DEFAULT NULL')
console.log('orders table: driver_id + customer_name added')

// 2b. Add driver_id to users table (to link driver users to drivers table)
await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS driver_id INT DEFAULT NULL')
console.log('users table: driver_id added')

// 3. Create hardcoded driver
const [existUser] = await pool.query("SELECT id FROM users WHERE username = 'driver001'")
if (existUser.length) {
  console.log('Driver account already exists.')
} else {
  // Insert into drivers table
  const [dResult] = await pool.query(
    `INSERT INTO drivers (name, emp_code, position, phone, status) VALUES (?, ?, ?, ?, ?)`,
    ['Juan Dela Cruz', 'DRV-001', 'Driver', '0917 000 0001', 'Available']
  )
  const driverId = dResult.insertId

  // Insert into users table — employee_id = NULL para sa drivers (sila ay nasa drivers table)
  await pool.query(
    `INSERT INTO users (name, username, password_hash, role, employee_id, driver_id) VALUES (?, ?, ?, 'driver', NULL, ?)`,
    ['Juan Dela Cruz', 'driver001', hashPassword('Driver2026'), driverId]
  )
  console.log('Driver account created! driver_id =', driverId)
}

console.log('─────────────────────────')
console.log('Username: driver001')
console.log('Password: Driver2026')
console.log('Role:     driver')
console.log('─────────────────────────')
process.exit(0)
