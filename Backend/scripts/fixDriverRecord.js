import pool from '../config/db.js'

// Check current state
const [users] = await pool.query("SELECT * FROM users WHERE username = 'driver001'")
const [drivers] = await pool.query("SELECT * FROM drivers")

console.log('driver001 user:', users[0] || 'NOT FOUND')
console.log('drivers table:', drivers.length ? drivers : 'EMPTY')

if (users.length && !drivers.length) {
  // Insert driver record
  const user = users[0]
  const [result] = await pool.query(
    `INSERT INTO drivers (name, emp_code, position, status) VALUES (?, ?, ?, 'Available')`,
    [user.name, 'DRV-001', 'Driver']
  )
  // Link driver_id to user
  await pool.query('UPDATE users SET driver_id = ? WHERE username = ?', [result.insertId, 'driver001'])
  console.log('\nDriver record created and linked. driver_id =', result.insertId)
} else if (users.length && drivers.length) {
  // Just make sure driver_id is linked
  const driver = drivers.find(d => d.name === users[0].name) || drivers[0]
  await pool.query('UPDATE users SET driver_id = ? WHERE username = ?', [driver.id, 'driver001'])
  console.log('\ndriver_id linked:', driver.id)
}

console.log('Done.')
process.exit(0)
