import pool from '../config/db.js'
import { hashPassword } from '../utils/password.js'

const employee = {
  name: 'Juan Dela Cruz',
  position: 'Delivery Staff',
  basic_salary: 15000,
  allowance: 500,
  commission: 0,
  status: 'Active',
  username: 'juan',
  password: 'Employee2026',
}

const conn = await pool.getConnection()
try {
  await conn.beginTransaction()

  // Insert employee
  const [result] = await conn.query(
    `INSERT INTO employees (name, position, basic_salary, allowance, commission, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [employee.name, employee.position, employee.basic_salary, employee.allowance, employee.commission, employee.status]
  )
  const empId = result.insertId

  // Set emp_code e.g. GK-001
  await conn.query(
    `UPDATE employees SET emp_code = CONCAT('GK-', LPAD(id, 3, '0')) WHERE id = ?`,
    [empId]
  )

  // Get the generated emp_code
  const [rows] = await conn.query('SELECT emp_code FROM employees WHERE id = ?', [empId])
  const empCode = rows[0].emp_code

  // Insert user account
  await conn.query(
    `INSERT INTO users (name, username, password_hash, role, employee_id)
     VALUES (?, ?, ?, 'employee', ?)`,
    [employee.name, employee.username, hashPassword(employee.password), empId]
  )

  await conn.commit()

  console.log('Employee account created!')
  console.log('─────────────────────────')
  console.log('Name:      ', employee.name)
  console.log('Emp Code:  ', empCode)
  console.log('Username:  ', employee.username)
  console.log('Password:  ', employee.password)
  console.log('Role:       employee')
  console.log('─────────────────────────')
} catch (e) {
  await conn.rollback()
  console.error('Error:', e.message)
} finally {
  conn.release()
  process.exit(0)
}
