import db from '../db.js'
import { hashPassword } from '../utils/password.js'

const customer = {
  name: 'Ana Reyes',
  username: 'ana',
  email: 'ana@gmail.com',
  phone: '0917 123 4567',
  address: 'Brgy. 3, Balayan, Batangas',
  password: 'Customer2026',
  status: 'Active',
  since: '2026-01-05',
  email_verified: 1, // already verified — no need for OTP
}

const [existing] = await db.query('SELECT id FROM customers WHERE username = ?', [customer.username])

if (existing.length) {
  console.log('Customer account already exists.')
} else {
  await db.query(
    `INSERT INTO customers (name, username, email, phone, address, password, status, since, email_verified)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [customer.name, customer.username, customer.email, customer.phone, customer.address,
     hashPassword(customer.password), customer.status, customer.since, customer.email_verified]
  )
  console.log('Customer account created!')
}

console.log('─────────────────────────')
console.log('Name:    ', customer.name)
console.log('Username:', customer.username)
console.log('Password:', customer.password)
console.log('Role:     customer')
console.log('─────────────────────────')

process.exit(0)
