import pool from '../config/db.js'
import { hashPassword } from '../utils/password.js'

// Fix driver001 — set role to 'driver' and reset password
await pool.query(
  "UPDATE users SET role = 'driver', password_hash = ? WHERE username = 'driver001'",
  [hashPassword('Driver2026')]
)

console.log('Fixed driver001:')
console.log('  role     → driver')
console.log('  password → Driver2026')

// Verify
const [rows] = await pool.query("SELECT id, name, username, role FROM users WHERE username = 'driver001'")
console.log('\nVerification:', rows[0])

process.exit(0)
