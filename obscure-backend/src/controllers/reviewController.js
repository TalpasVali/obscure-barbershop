const Review = require('../models/Review');
const Barber = require('../models/Barber');
const Appointment = require('../models/Appointment');

// Creează un nou review și actualizează media rating-urilor pentru barber
exports.createReview = async (req, res) => {
  try {
    const { barberId, userId, rating, comment, appointmentId } = req.body;
    const review = new Review({
      barberId,
      userId,
      rating,
      comment,
      appointmentId
    });
    console.log(review);
    await review.save();

    // Calculează noua medie pentru barber-ul respectiv
    const reviews = await Review.find({ barberId });
    const averageRating = reviews.length > 0 
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
      : 0;
    
    // Actualizează câmpul review (rating mediu) din modelul Barber
    await Barber.findByIdAndUpdate(barberId, { reviewCount: reviews.length, averageRating: averageRating });
    await Appointment.findByIdAndUpdate(appointmentId, { reviewed: true });
    res.status(201).json( review );
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Obține toate review-urile pentru un anumit frizer și calculează media
exports.getReviewsByBarber = async (req, res) => {
  try {
    const { barberId } = req.params;
    const reviews = await Review.find({ barberId });
    let averageRating = 0;
    if (reviews.length > 0) {
      averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
      averageRating = Math.round(averageRating * 10) / 10;
    }
    res.status(200).json({
      data: {
        reviews,
        averageRating
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getReviewsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const reviews = await Review.find({ userId });

    let averageRating = 0;
    if (reviews.length > 0) {
      averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
      averageRating = Math.round(averageRating * 10) / 10;
    }
    res.status(200).json( {reviews, averageRating} );
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};