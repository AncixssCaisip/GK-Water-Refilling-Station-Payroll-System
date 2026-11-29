import pool from '../config/db.js'

await pool.query("UPDATE settings SET setting_value = '0' WHERE setting_key = 'total_deduction'")
console.log('Total deduction reset to 0.')
process.exit(0)
