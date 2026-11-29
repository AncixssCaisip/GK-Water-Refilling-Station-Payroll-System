import express from 'express'
import pool from '../config/db.js'
import db from '../db.js'
import { sendError, AppError } from '../utils/appError.js'

const router = express.Router()

// Helper — get driver record from username
async function getDriverByUsername(username) {
  const [users] = await pool.query(
    'SELECT u.*, d.* FROM users u JOIN drivers d ON d.id = u.driver_id WHERE u.username = ? AND u.role = ?',
    [username, 'driver']
  )
  return users[0]
}

// ── GET /api/driver/profile?username=driver001 ────────────────────────────────
router.get('/profile', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    if (!username) throw new AppError('username is required.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)
    res.json({
      id:        driver.driver_id || driver.id,
      name:      driver.name,
      empCode:   driver.emp_code,
      position:  driver.position,
      phone:     driver.phone || '',
      address:   driver.address || '',
      email:     driver.email || '',
      photo:     driver.photo || null,
      status:    driver.status,
      username:  username,
      role:      'Driver',
    })
  } catch (e) { sendError(res, e) }
})

// ── PUT /api/driver/profile?username=driver001 ────────────────────────────────
router.put('/profile', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    if (!username) throw new AppError('username is required.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)
    const { name, phone, address, email } = req.body
    await pool.query(
      'UPDATE drivers SET name = ?, phone = ?, address = ?, email = ? WHERE id = ?',
      [name || driver.name, phone || '', address || '', email || '', driver.driver_id || driver.id]
    )
    await pool.query('UPDATE users SET name = ? WHERE username = ?', [name || driver.name, username])
    res.json({ message: 'Profile updated.' })
  } catch (e) { sendError(res, e) }
})

// ── PUT /api/driver/photo?username=driver001 ──────────────────────────────────
router.put('/photo', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    const { photo } = req.body
    if (!photo || !photo.startsWith('data:image/')) throw new AppError('Invalid photo.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)
    await pool.query('UPDATE drivers SET photo = ? WHERE id = ?', [photo, driver.driver_id || driver.id])
    res.json({ message: 'Photo updated.' })
  } catch (e) { sendError(res, e) }
})

// ── GET /api/driver/attendance?username=driver001 ─────────────────────────────
router.get('/attendance', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    if (!username) throw new AppError('username is required.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)

    // Drivers share the attendance table via emp_code
    const [rows] = await pool.query(
      `SELECT a.id, a.date, a.time_in AS timeIn, a.time_out AS timeOut,
              a.total_hours AS totalHours, a.is_late AS isLate,
              IF(a.is_late, 'Late', 'On time') AS status
       FROM attendance a
       JOIN employees e ON e.id = a.employee_id
       WHERE e.emp_code = ?
       ORDER BY a.id DESC`,
      [driver.emp_code]
    )
    res.json(rows)
  } catch (e) {
    // Driver may not be in employees table — return empty array
    res.json([])
  }
})

// ── GET /api/driver/deliveries?username=driver001 ─────────────────────────────
router.get('/deliveries', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    if (!username) throw new AppError('username is required.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)

    const [rows] = await db.query(
      `SELECT * FROM orders WHERE driver = ? ORDER BY id DESC`,
      [driver.name]
    )
    res.json(rows)
  } catch (e) { sendError(res, e) }
})

// ── PUT /api/driver/deliveries/:id/deliver?username=driver001 ─────────────────
router.put('/deliveries/:id/deliver', async (req, res) => {
  try {
    const { id } = req.params
    const { amount } = req.body
    if (!amount || isNaN(amount)) throw new AppError('Enter the amount to be paid.')

    // Get order to compute commission
    const [orders] = await db.query('SELECT * FROM orders WHERE id = ?', [id])
    if (!orders.length) throw new AppError('Order not found.')
    const order = orders[0]

    // Get commission_per_gallon from settings
    const { getSettings } = await import('../services/settingsService.js')
    const settings = await getSettings()
    const commission = order.qty * settings.commission_per_gallon

    // Update order status
    await db.query(
      "UPDATE orders SET status = 'Delivered', amount = ?, driver_commission = ? WHERE id = ?",
      [Number(amount), commission, id]
    )

    // Also record in sales table for analytics
    const today = new Date().toISOString().slice(0, 10)
    await pool.query(
      "INSERT INTO sales (sale_date, item, quantity, price, amount) VALUES (?, ?, ?, ?, ?)",
      [today, `Delivery - ${order.qty} gallon(s)`, order.qty, Number(amount) / order.qty, Number(amount)]
    )

    const [rows] = await db.query('SELECT * FROM orders WHERE id = ?', [id])
    res.json({ ...rows[0], commission_earned: commission })
  } catch (e) { sendError(res, e) }
})

// ── PUT /api/driver/status?username=driver001 ─────────────────────────────────
// Toggle driver availability
router.put('/status', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    const { status } = req.body // 'Available' | 'Unavailable'
    if (!['Available', 'Unavailable'].includes(status)) throw new AppError('Invalid status.')
    const driver = await getDriverByUsername(username)
    if (!driver) throw new AppError('Driver not found.', 404)
    await pool.query('UPDATE drivers SET status = ? WHERE id = ?', [status, driver.driver_id || driver.id])
    res.json({ message: `Status set to ${status}.`, status })
  } catch (e) { sendError(res, e) }
})

// ── PUT /api/driver/password?username=driver001 ───────────────────────────────
router.put('/password', async (req, res) => {
  try {
    const username = (req.query.username || '').trim().toLowerCase()
    const { hashPassword, verifyPassword } = await import('../utils/password.js')
    const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username])
    const user = users[0]
    if (!user) throw new AppError('User not found.', 404)
    if (!verifyPassword(req.body.current, user.password_hash)) throw new AppError('Current password is incorrect.')
    if (!req.body.next || req.body.next.length < 8) throw new AppError('Use a password with at least 8 characters.')
    await pool.query('UPDATE users SET password_hash = ? WHERE username = ?', [hashPassword(req.body.next), username])
    res.json({ message: 'Password changed.' })
  } catch (e) { sendError(res, e) }
})

export default router
