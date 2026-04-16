const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

const routerMap = {
    'museums': { name: 'Museum', pk: 'Museum_ID' },
    'departments': { name: 'Department', pk: 'Department_ID' },
    'employees': { name: 'Employee', pk: 'Emp_ID' },
    'employee_contacts': { name: 'Employee_Contact', pk: 'Emp_ID' },
    'curators': { name: 'Curator', pk: 'Curator_ID' },
    'artifacts': { name: 'Artifact', pk: 'Artifact_ID' },
    'exhibitions': { name: 'Exhibition', pk: 'Exhibition_ID' },
    'artifact_exhibitions': { name: 'Artifact_Exhibition', pk: 'Artifact_ID' },
    'visitors': { name: 'Visitor', pk: 'Visitor_ID' },
    'visit_records': { name: 'Visit_Record', pk: 'Visit_ID' },
    'donation_records': { name: 'Donation_Record', pk: 'Donation_No' }
};

app.get('/api/:resource', async (req, res) => {
    try {
        const routeInfo = routerMap[req.params.resource];
        if (!routeInfo) return res.status(404).json({ error: 'Not found' });
        
        const [rows] = await db.query(`SELECT * FROM \`${routeInfo.name}\``);
        res.json(rows);
    } catch (err) {
        console.error("GET Error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/:resource', async (req, res) => {
    try {
        const routeInfo = routerMap[req.params.resource];
        if (!routeInfo) return res.status(404).json({ error: 'Not found' });
        
        const data = req.body;
        for (const key in data) {
            if (data[key] === '') data[key] = null; // Clean empty fields mapped to dates/numbers
        }

        const keys = Object.keys(data);
        const values = Object.values(data);
        const placeholders = keys.map(() => '?').join(', ');
        
        const escapedKeys = keys.map(k => '`' + k + '`').join(', ');
        const query = `INSERT INTO \`${routeInfo.name}\` (${escapedKeys}) VALUES (${placeholders})`;
        await db.query(query, values);
        
        res.status(201).json({ message: 'Record added successfully' });
    } catch (err) {
        console.error("POST Error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/:resource/:id', async (req, res) => {
    try {
        const routeInfo = routerMap[req.params.resource];
        if (!routeInfo) return res.status(404).json({ error: 'Not found' });
        
        const query = `DELETE FROM \`${routeInfo.name}\` WHERE \`${routeInfo.pk}\` = ?`;
        await db.query(query, [req.params.id]);
        
        res.json({ message: 'Record deleted successfully' });
    } catch (err) {
        console.error("DELETE Error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/', (req, res) => {
    res.json({ message: "Welcome to the Museum Management Backend API" });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!', details: err.message });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend API Server running correctly on port ${PORT}`);
    console.log(`Test API at: http://localhost:${PORT}/api/museums`);
});
