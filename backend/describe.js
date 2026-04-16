require('dotenv').config();
const mysql = require('mysql2/promise');

async function checkSchema() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'museum_db',
        });
        
        for (let table of ['Museum', 'Artifact', 'Visitor', 'Employee']) {
            const [rows] = await connection.query(`DESCRIBE ${table}`);
            console.log(`\n--- ${table} SCHEMA ---`);
            rows.forEach(r => console.log(`${r.Field} (${r.Type})`));
        }
        await connection.end();
    } catch (err) {
        console.error(err);
    }
}
checkSchema();
