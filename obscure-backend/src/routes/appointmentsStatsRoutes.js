const express = require('express');
const router = express.Router();
const appointmentsStatsController = require('../controllers/appointmentsStatsController');

router.get('/:barberId/:granularity', appointmentsStatsController.getStats);

module.exports = router