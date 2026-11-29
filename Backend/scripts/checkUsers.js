import pool from '../config/db.js'
import { hashPassword } from '../utils/password.js'

const [users] = await pool.query('SELECT id, name, username, role FROM users ORDER BY role')
console.log('All users in database:')
console.log('─────────────────────────────────')
users.forEach(u => console.log(`  ${u.role.padEnd(10)} | ${u.username.padEnd(15)} | ${u.name}`))
console.log('─────────────────────────────────')
console.log('Total:', users.length)

// Also check if driver001 password matches
const [driverRows] = await pool.query("SELECT * FROM users WHERE username = 'driver001'")
if (driverRows.length) {
  const match = driverRows[0].password_hash === hashPassword('Driver2026')
  console.log('\ndriver001 password match:', match)
} else {
  console.log('\ndriver001: NOT FOUND')
}

process.exit(0)
