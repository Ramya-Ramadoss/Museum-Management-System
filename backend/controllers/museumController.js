const db = require('../config/db');

// Get all museums
exports.getAllMuseums = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Museum');
        res.json(rows);
    } catch (error) {
        console.error('Error in getAllMuseums:', error);
        res.status(500).json({ error: 'Database error fetching museums: ' + error.message });
    }
};

// Add a new museum
exports.addMuseum = async (req, res) => {
    const { Museum_ID, Museum_Name, City, State } = req.body;
    
    // Input Validation
    if (!Museum_ID || !Museum_Name || !City || !State) {
        return res.status(400).json({ error: 'Missing required fields: Museum_ID, Museum_Name, City, State' });
    }

    try {
        const query = 'INSERT INTO Museum (Museum_ID, Museum_Name, City, State) VALUES (?, ?, ?, ?)';
        await db.query(query, [Museum_ID, Museum_Name, City, State]);
        res.status(201).json({ message: 'Museum added successfully!' });
    } catch (error) {
        console.error('Error in addMuseum:', error);
        // Handle duplicate primary key
        if(error.code === 'ER_DUP_ENTRY') {
             return res.status(409).json({ error: 'Museum_ID already exists' });
        }
        res.status(500).json({ error: 'Database error adding museum' });
    }
};

// Delete a museum
exports.deleteMuseum = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM Museum WHERE Museum_ID = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Museum not found' });
        }
        res.json({ message: 'Museum deleted successfully!' });
    } catch (error) {
        console.error('Error in deleteMuseum:', error);
        // Handle foreign key constraint failure
        if(error.code === 'ER_ROW_IS_REFERENCED_2') {
             return res.status(400).json({ error: 'Cannot delete: Museum is referenced by other records (e.g. Artifacts or Employees).' });
        }
        res.status(500).json({ error: 'Database error deleting museum' });
    }
};
