// src/routes/availabilityRoutes.js
const express = require('express');
const router = express.Router();
const availabilityController = require('../controllers/availabilityController');

// GET /api/availability
router.get('/:barberId', availabilityController.getAvailability);

module.exports = router;
