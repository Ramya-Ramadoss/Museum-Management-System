require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');

async function dumpSchema() {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'student123',
            database: process.env.DB_NAME || 'museum_db',
        });
        
        let output = "";
        for (let table of ['Museum', 'Artifact', 'Visitor', 'Employee']) {
            const [rows] = await pool.query(`DESCRIBE ${table}`);
            output += `\nTABLE: ${table}\n`;
            rows.forEach(r => {
                output += `- ${r.Field} : ${r.Type}\n`;
            });
        }
        fs.writeFileSync('schema_dump.txt', output);
        console.log("SCHEMA DUMPED TO schema_dump.txt");
        process.exit(0);
    } catch (err) {
        fs.writeFileSync('schema_dump.txt', "ERROR: " + err.message);
        process.exit(1);
    }
}
dumpSchema();
