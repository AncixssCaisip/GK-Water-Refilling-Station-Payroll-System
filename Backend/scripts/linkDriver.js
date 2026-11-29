import pool from '../config/db.js'

const [drivers] = await pool.query("SELECT id FROM drivers WHERE emp_code = 'DRV-001'")
if (drivers.length) {
  await pool.query("UPDATE users SET driver_id = ? WHERE username = 'driver001'", [drivers[0].id])
  console.log('driver_id linked to user. driver_id =', drivers[0].id)
} else {
  console.log('No driver found with emp_code DRV-001')
}
process.exit(0)
