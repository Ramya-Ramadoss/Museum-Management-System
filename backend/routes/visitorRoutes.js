const express = require('express');
const router = express.Router();
const visitorController = require('../controllers/visitorController');

router.get('/', visitorController.getAllVisitors);
router.post('/', visitorController.addVisitor);
router.delete('/:id', visitorController.deleteVisitor);

module.exports = router;
