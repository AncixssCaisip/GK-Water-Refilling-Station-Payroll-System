import pool from '../config/db.js'
import db from '../db.js'

// 1. Add driver_commission column to orders table
await db.query('ALTER TABLE orders ADD COLUMN IF NOT EXISTS driver_commission DECIMAL(10,2) DEFAULT 0')
console.log('orders table: driver_commission column added')

// 2. Add commission_per_gallon to settings
await pool.query("INSERT INTO settings (setting_key, setting_value) VALUES ('commission_per_gallon', '5') ON DUPLICATE KEY UPDATE setting_value = setting_value")
console.log('settings: commission_per_gallon = 5 (default)')

console.log('\nDone!')
process.exit(0)
