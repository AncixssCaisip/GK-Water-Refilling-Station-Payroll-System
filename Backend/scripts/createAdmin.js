import pool from '../config/db.js'
import { hashPassword } from '../utils/password.js'

const admin = {
  name: 'Owner',
  username: 'gkadmin',
  password: 'GKadmin2026',
  role: 'admin',
}

const [existing] = await pool.query('SELECT id FROM users WHERE username = ?', [admin.username])

if (existing.length) {
  console.log('Admin account already exists.')
} else {
  await pool.query(
    'INSERT INTO users (name, username, password_hash, role) VALUES (?, ?, ?, ?)',
    [admin.name, admin.username, hashPassword(admin.password), admin.role]
  )
  console.log('Admin account created!')
}

console.log('─────────────────────────')
console.log('Username:', admin.username)
console.log('Password:', admin.password)
console.log('Role:    ', admin.role)
console.log('─────────────────────────')

process.exit(0)
