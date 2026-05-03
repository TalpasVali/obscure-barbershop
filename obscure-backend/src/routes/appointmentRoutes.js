const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// GET /api/appointments
router.get('/', appointmentController.getAppointments);

// POST /api/appointments
router.post('/', appointmentController.createAppointment);

// GET /api/appointments/:id
router.get('/user/:id', appointmentController.getAppointmetsByUserId);

// GET /api/appointments/barber/:id
router.get('/barber/:id', appointmentController.getAppointmentsByBarberId);

// POST /api/appointments/:id/cancel
router.post('/:id/cancel', appointmentController.cancelAppointment);


router.get('/upcoming/:barberId', appointmentController.getUpcomingAppointments)

module.exports = router;
