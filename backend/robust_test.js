require('dotenv').config();
const mysql = require('mysql2/promise');

async function debug() {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root123',
            database: process.env.DB_NAME || 'museum_db',
        });
        
        console.log("AWAITING CONNECTION...");
        const conn = await pool.getConnection();
        console.log("CONNECTION SUCCESS!");
        
        console.log("AWAITING QUERY...");
        const [rows] = await conn.query('SELECT * FROM Museum');
        console.log("QUERY SUCCESS!", JSON.stringify(rows));
        
        conn.release();
        process.exit(0);
    } catch(err) {
        console.error("FATAL ERROR:", err.code);
        console.error("MESSAGE:", err.message);
        process.exit(1);
    }
}
debug();
