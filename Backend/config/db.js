import mysql from 'mysql2/promise.js'

const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: "",
    database: 'gkrefillingdb',
    dateStrings: true,      // keep DATE / TIME values as plain text (2026-11-18, 08:05:00)
    decimalNumbers: true,   // return DECIMAL columns as numbers
})

export default pool;
