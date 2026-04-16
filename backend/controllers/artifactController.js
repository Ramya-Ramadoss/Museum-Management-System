const db = require('../config/db');

// Get all artifacts
exports.getAllArtifacts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Artifact');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database error fetching artifacts', details: error.message });
    }
};

// Add a new artifact
exports.addArtifact = async (req, res) => {
    const { Artifact_ID, Artifact_Name, Category, Museum_ID } = req.body;
    
    // Input validation
    if (!Artifact_ID || !Artifact_Name || !Category) {
        return res.status(400).json({ error: 'Please provide Artifact_ID, Artifact_Name, Category' });
    }

    try {
        const query = 'INSERT INTO Artifact (Artifact_ID, Artifact_Name, Category, Museum_ID) VALUES (?, ?, ?, ?)';
        await db.query(query, [Artifact_ID, Artifact_Name, Category, Museum_ID || null]);
        res.status(201).json({ message: 'Artifact added successfully' });
    } catch (error) {
        if(error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Artifact_ID already exists' });
        res.status(500).json({ error: 'Database error adding artifact', details: error.message });
    }
};

exports.deleteArtifact = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM Artifact WHERE Artifact_ID = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Artifact not found' });
        res.json({ message: 'Artifact deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database error deleting artifact', details: error.message });
    }
};
