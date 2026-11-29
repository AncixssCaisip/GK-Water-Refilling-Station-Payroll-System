import pool from '../config/db.js'
import db from '../db.js'

export const insert = async (sale) => {
    const [result] = await pool.query(
        "INSERT INTO sales(sale_date, item, quantity, price, amount) VALUES (?, ?, ?, ?, ?)",
        [sale.date, sale.item, sale.quantity, sale.price, sale.amount]
    )
    return result.insertId
}

// Total sales for a month — walk-in sales + delivered orders
export const monthTotal = async (month) => {
    // Walk-in sales
    const [walkIn] = await pool.query(
        "SELECT COALESCE(SUM(amount), 0) AS total FROM sales WHERE DATE_FORMAT(sale_date, '%Y-%m') = ?",
        [month]
    )

    // Delivered orders
    const [deliveries] = await db.query(
        "SELECT COALESCE(SUM(amount), 0) AS total FROM orders WHERE status = 'Delivered' AND DATE_FORMAT(date, '%Y-%m') = ?",
        [month]
    )

    return Number(walkIn[0].total) + Number(deliveries[0].total)
}
