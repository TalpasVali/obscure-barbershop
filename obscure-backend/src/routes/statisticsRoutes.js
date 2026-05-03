// src/routes/statsRoutes.js
const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// /api/stats
router.get('/revenue', statsController.getRevenueStats);

router.get('/revenue/evolution', statsController.getMonthlyEvolution);

router.get('/clients', statsController.getClientsStats);

router.get('/barbers/performance', statsController.getBarbersPerformance);

router.get('/occupancy/heatmap', statsController.getHourlyHeatmap);

router.get('/services/popularity', statsController.getServicesPopularity);

module.exports = router;
