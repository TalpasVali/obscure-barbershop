// src/controllers/statsController.js
const statisticsHelpers = require("../helpers/statisticsHelpers");

// 1. Cifră de afaceri pentru luna trecută
async function getRevenueStats(req, res, next) {
  try {
    const data = await statisticsHelpers.getRevenueStats(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// 2. Evoluția zilnică a veniturilor în luna trecută
async function getMonthlyEvolution(req, res, next) {
  try {
    const data = await statisticsHelpers.getMonthlyEvolution(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// 3. Statistici despre clienți (total, noi vs. recurenți)
async function getClientsStats(req, res, next) {
  try {
    const data = await statisticsHelpers.getClientsStats();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// 4. Performanța barberilor în luna trecută
async function getBarbersPerformance(req, res, next) {
  try {
    const data = await statisticsHelpers.getBarbersPerformance(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// 5. Heatmap orară de ocupare (ultimele 7 zile)
async function getHourlyHeatmap(req, res, next) {
  try {
    const data = await statisticsHelpers.getHourlyHeatmapCurrentWeek(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// 6. Statistici despre cele mai populare servicii
async function getServicesPopularity(req, res, next) {
  try {
    const data = await statisticsHelpers.getServicesPopularity();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getRevenueStats,
  getMonthlyEvolution,
  getClientsStats,
  getBarbersPerformance,
  getHourlyHeatmap,
  getServicesPopularity,
};
