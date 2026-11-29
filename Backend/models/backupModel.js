import pool from '../config/db.js';

export const exportAll = async () => {
    const [employees] = await pool.query("SELECT * FROM employees ORDER BY id");
    const [attendance] = await pool.query("SELECT * FROM attendance ORDER BY id");
    const [sales] = await pool.query("SELECT * FROM sales ORDER BY id");
    const [notifications] = await pool.query("SELECT * FROM notifications ORDER BY id");
    const [settings] = await pool.query("SELECT * FROM settings");
    const [accounts] = await pool.query("SELECT * FROM users WHERE role = 'employee' ORDER BY id");   // employee logins
    return { employees, accounts, attendance, sales, notifications, settings };
};

const copyRows = async (conn, table, rows) => {
    if (!rows.length) return;
    const cols = Object.keys(rows[0]);
    await conn.query(`INSERT INTO ${table} (${cols.join(',')}) VALUES ?`, [rows.map((r) => cols.map((c) => r[c]))]);
};

// replaces everything in one transaction, so a bad backup never leaves half-restored data
export const restoreAll = async (data) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();
        for (const t of ['attendance', 'employees', 'sales', 'notifications', 'settings']) await conn.query(`DELETE FROM ${t}`);
        await copyRows(conn, 'employees', data.employees);
        await copyRows(conn, 'users', (data.accounts || []).map(({ id, ...rest }) => rest));
        await copyRows(conn, 'attendance', data.attendance);
        await copyRows(conn, 'sales', data.sales);
        await copyRows(conn, 'notifications', data.notifications);
        await copyRows(conn, 'settings', data.settings);
        await conn.commit();
    } catch (e) {
        await conn.rollback();
        throw e;
    } finally {
        conn.release();
    }
};
