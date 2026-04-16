const express = require('express');
const router = express.Router();
const museumController = require('../controllers/museumController');

router.get('/', museumController.getAllMuseums);
router.post('/', museumController.addMuseum);
router.delete('/:id', museumController.deleteMuseum);

module.exports = router;
