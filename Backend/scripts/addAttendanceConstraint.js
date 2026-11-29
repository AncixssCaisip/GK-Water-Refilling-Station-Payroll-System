import pool from '../config/db.js'

try {
  await pool.query('ALTER TABLE attendance ADD UNIQUE KEY unique_emp_date (employee_id, date)')
  console.log('Unique constraint added — one record per employee per day.')
} catch (e) {
  if (e.code === 'ER_DUP_KEYNAME') {
    console.log('Unique constraint already exists.')
  } else {
    console.error('Error:', e.message)
  }
}

process.exit(0)
