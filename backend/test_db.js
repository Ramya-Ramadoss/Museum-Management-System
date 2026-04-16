const pool = require('./config/db');

async function checkSchema() {
    try {
        const [tables] = await pool.query('SHOW TABLES');
        console.log('Tables:', tables);
        
        for (let row of tables) {
            let tableName = Object.values(row)[0];
            const [desc] = await pool.query(`DESCRIBE \`${tableName}\``);
            console.log(`\nTable Schema: ${tableName}`);
            console.table(desc);
        }
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

checkSchema();
