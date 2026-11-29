import db from '../db.js'

// Get all orders without customer_name
const [orders] = await db.query('SELECT * FROM orders WHERE customer_name IS NULL OR customer_name = ""')
console.log(`Found ${orders.length} orders without customer name.`)

// Get all customers
const [customers] = await db.query('SELECT id, name FROM customers')

for (const order of orders) {
  // Try to match by looking at the first customer (single-customer system for now)
  if (customers.length > 0) {
    await db.query('UPDATE orders SET customer_name = ? WHERE id = ?', [customers[0].name, order.id])
    console.log(`Order #${order.id} → customer_name set to "${customers[0].name}"`)
  }
}

console.log('Done.')
process.exit(0)
