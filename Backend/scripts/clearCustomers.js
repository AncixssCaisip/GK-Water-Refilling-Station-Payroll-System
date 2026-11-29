import pool from '../config/db.js'
import db from '../db.js'

await pool.query('DELETE FROM verification_tokens')
await db.query('DELETE FROM customers')
await db.query('ALTER TABLE customers AUTO_INCREMENT = 1')
console.log('verification_tokens and customers cleared.')
process.exit(0)
