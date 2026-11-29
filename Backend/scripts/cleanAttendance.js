import pool from '../config/db.js'

// Keep only the latest record per employee per day, delete duplicates
const [duplicates] = await pool.query(`
  SELECT id FROM attendance 
  WHERE id NOT IN (
    SELECT MAX(id) FROM attendance 
    GROUP BY employee_id, date
  )
`)

if (duplicates.length === 0) {
  console.log('No duplicate attendance records found.')
} else {
  const ids = duplicates.map(r => r.id)
  await pool.query(`DELETE FROM attendance WHERE id IN (${ids.join(',')})`)
  console.log(`Deleted ${duplicates.length} duplicate attendance record(s).`)
}

process.exit(0)
