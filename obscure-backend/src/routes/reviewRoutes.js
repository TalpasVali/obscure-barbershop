const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// POST: Creează un nou review
router.post('/', reviewController.createReview);

// GET: Obține toate review-urile pentru un anumit frizer
router.get('/:barberId', reviewController.getReviewsByBarber);

// GET: Obține un review după userId
router.get('/user/:userId', reviewController.getReviewsByUser);

module.exports = router;
