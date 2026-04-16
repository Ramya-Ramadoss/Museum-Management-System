const express = require('express');
const router = express.Router();
const artifactController = require('../controllers/artifactController');

router.get('/', artifactController.getAllArtifacts);
router.post('/', artifactController.addArtifact);
router.delete('/:id', artifactController.deleteArtifact);

module.exports = router;
