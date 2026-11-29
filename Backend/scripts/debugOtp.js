import pool from '../config/db.js'

const [rows] = await pool.query('SELECT *, NOW() as db_now FROM verification_tokens ORDER BY id DESC LIMIT 5')
console.log('verification_tokens table:')
if (rows.length === 0) {
  console.log('  Empty — no tokens saved yet.')
} else {
  rows.forEach(r => {
    console.log(`  email: ${r.email}`)
    console.log(`  token: ${r.token}`)
    console.log(`  type: ${r.type}`)
    console.log(`  expires_at: ${r.expires_at}`)
    console.log(`  db NOW(): ${r.db_now}`)
    console.log(`  expired: ${r.expires_at < r.db_now}`)
    console.log('  ---')
  })
}

process.exit(0)
