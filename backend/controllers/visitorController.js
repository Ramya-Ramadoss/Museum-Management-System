const db = require('../config/db');

exports.getAllVisitors = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Visitor');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database error fetching visitors' });
    }
};

exports.addVisitor = async (req, res) => {
    const { Visitor_ID, Name, Gender } = req.body;
    
    if (!Visitor_ID || !Name || !Gender) {
        return res.status(400).json({ error: 'Missing required visitor fields' });
    }

    try {
        const query = 'INSERT INTO Visitor (Visitor_ID, Name, Gender) VALUES (?, ?, ?)';
        await db.query(query, [Visitor_ID, Name, Gender]);
        res.status(201).json({ message: 'Visitor added successfully' });
    } catch (error) {
        if(error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Visitor_ID already exists' });
        res.status(500).json({ error: 'Database error adding visitor' });
    }
};

exports.deleteVisitor = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM Visitor WHERE Visitor_ID = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Visitor not found' });
        res.json({ message: 'Visitor deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database error deleting visitor' });
    }
};
