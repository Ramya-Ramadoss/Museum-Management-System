const db = require('../config/db');

exports.getAllEmployees = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Employee');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database error fetching employees' });
    }
};

exports.addEmployee = async (req, res) => {
    const { Emp_ID, First_Name, Last_Name, Designation, Department_ID } = req.body;
    
    if (!Emp_ID || !First_Name || !Designation) {
        return res.status(400).json({ error: 'Missing required employee fields' });
    }

    try {
        const query = 'INSERT INTO Employee (Emp_ID, First_Name, Last_Name, Designation, Department_ID) VALUES (?, ?, ?, ?, ?)';
        await db.query(query, [Emp_ID, First_Name, Last_Name || null, Designation, Department_ID || null]);
        res.status(201).json({ message: 'Employee added successfully' });
    } catch (error) {
        if(error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Employee ID already exists' });
        res.status(500).json({ error: 'Database error adding employee' });
    }
};

exports.deleteEmployee = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM Employee WHERE Emp_ID = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Employee not found' });
        res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database error deleting employee' });
    }
};
