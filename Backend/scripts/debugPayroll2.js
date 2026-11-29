import * as employeeModel from '../models/employeeModel.js'
import pool from '../config/db.js'

// Check what employeeModel.fetch() returns
const employees = await employeeModel.fetch()
console.log('employeeModel.fetch() result:')
employees.forEach(e => console.log(` ${e.emp_code} | ${e.name} | role: ${e.role} | status: ${e.status}`))

// Check getDriverCommission directly
const [rows] = await (await import('../db.js')).default.query(
  `SELECT COALESCE(SUM(driver_commission), 0) AS total
   FROM orders
   WHERE driver = ? AND status = 'Delivered'
   AND date BETWEEN ? AND ?`,
  ['Jay Anthony Nunez', '2026-11-16', '2026-11-30']
)
console.log('\nDriver commission query result:', rows[0])

process.exit(0)
