import pool from '../config/db.js'

await pool.query('DELETE FROM notifications')
await pool.query('ALTER TABLE notifications AUTO_INCREMENT = 1')
console.log('Notifications cleared.')
process.exit(0)
