import pool from '../config/db.js'
import { hashPassword, verifyPassword } from '../utils/password.js'

const [rows] = await pool.query("SELECT * FROM users WHERE username = 'juan'")
if (!rows.length) {
  console.log('No user found with username: juan')
} else {
  const user = rows[0]
  console.log('Found user:', user.name, '| role:', user.role)
  console.log('DB hash:  ', user.password_hash)
  console.log('New hash: ', hashPassword('Employee2026'))
  console.log('Match:    ', verifyPassword('Employee2026', user.password_hash))
}

process.exit(0)
