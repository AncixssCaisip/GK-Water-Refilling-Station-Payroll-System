import pool from '../config/db.js'

const [rows] = await pool.query(`
  SELECT u.username, u.role, u.employee_id, u.driver_id, e.status AS emp_status
  FROM users u
  LEFT JOIN employees e ON e.id = u.employee_id
  WHERE u.role IN ('employee', 'driver')
`)

console.log('Employee/Driver accounts:')
rows.forEach(r => console.log(` ${r.username} | role: ${r.role} | employee_id: ${r.employee_id} | driver_id: ${r.driver_id} | emp_status: ${r.emp_status}`))
process.exit(0)
