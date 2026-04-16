require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root123',
            database: process.env.DB_NAME || 'museum_db',
        });
        console.log("Connected successfully to database!");
        
        const [rows] = await connection.query('SELECT * FROM Museum');
        console.log("Successfully queried Museum table:", rows);
        
        await connection.end();
    } catch (err) {
        console.error("DATABASE ERROR ENCOUNTERED:");
        console.error(err.message);
        console.error("Code:", err.code);
    }
}

testConnection();
