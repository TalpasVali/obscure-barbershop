const mongoose = require('mongoose');
const Appointment = require('../models/Appointment'); // asigură-te că calea este corectă
const User = require('../models/User');
const Review = require('../models/Review');

async function updateUserPreferences(userId) {
  try {
    const user = await User.findById(userId);
    if (!user) {
      console.error("Utilizatorul nu a fost găsit");
      return;
    }
    
    const topServicesResult = await Appointment.aggregate([
      { 
        $match: { 
          user: { $exists: true, $eq: new mongoose.Types.ObjectId(userId) } 
        } 
      },
      { 
        $group: { _id: "$service", count: { $sum: 1 } } 
      },
      { $sort: { count: -1 } },
      { $limit: 3 },
      { $project: { service: "$_id", count: 1, _id: 0 } }
    ]);
    
    const favoriteServices =( topServicesResult[0]) || null;
  
    const preferredTimeSlotResult = await Appointment.aggregate([
      { 
        $match: { 
          user: { $exists: true, $eq: new mongoose.Types.ObjectId(userId) } 
        } 
      },
      {
        $project: {
          hour: { $hour: "$dateTime" }
        }
      },
      {
        $project: {
          timeSlot: {
            $switch: {
              branches: [
                { case: { $and: [ { $gte: ["$hour", 9] }, { $lt: ["$hour", 12] } ] }, then: "morning" },
                { case: { $and: [ { $gte: ["$hour", 12] }, { $lt: ["$hour", 15] } ] }, then: "midday" },
                { case: { $and: [ { $gte: ["$hour", 15] }, { $lt: ["$hour", 18] } ] }, then: "evening" }
              ],
              default: "other"
            }
          },
          hour: 1
        }
      },
      {
        $group: { 
          _id: "$timeSlot", 
          minHour: { $min: "$hour" },
          maxHour: { $max: "$hour" },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 1 },
      { $project: { 
          _id: 0, 
          timeSlot: "$_id",
          preferredHours: { 
            $concat: [ { $toString: "$minHour" }, ":00", "-", { $toString: "$maxHour" }, ":00" ]
          }
        } 
      }
    ]);
    
    const popularInterval = (preferredTimeSlotResult[0] && preferredTimeSlotResult[0].timeSlot) || null;
    const popularHours = (preferredTimeSlotResult[0] && preferredTimeSlotResult[0].preferredHours) || null;

    const preferredTimeSlot = (popularInterval && popularHours) || null;
    
    const preferredBarberResult = await Appointment.aggregate([
      { 
        $match: { 
          user: { $exists: true, $eq: new mongoose.Types.ObjectId(userId) } 
        } 
      },
      { 
        $group: { _id: "$barber", count: { $sum: 1 } } 
      },
      { $sort: { count: -1 } },
      { $limit: 1 },
      { $project: { barber: "$_id", count: 1, _id: 0 } }
    ]);
    
    const preferredBarber = (preferredBarberResult[0]) || null;

    const totalAppointments = await Appointment.countDocuments({
      user: new mongoose.Types.ObjectId(userId)
    });
    
    const averageRatingResult = await Review.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: "$user", averageRating: { $avg: "$rating" } } },
      { $project: { averageRating: 1, _id: 0 } }
    ])

    const averageRating = (averageRatingResult[0] && averageRatingResult[0].averageRating) || null;


    await User.findByIdAndUpdate(userId, {
      $set: {
        "preferences.favoriteServices": favoriteServices,
        "preferences.preferredTimeSlots": {
          popularInterval: popularInterval,
          popularHours: popularHours},
        "preferences.preferredBarber": preferredBarber,
        "preferences.totalAppointments": totalAppointments,
        "preferences.averageRating": averageRating
      }
    });
  } catch (error) {
    console.error("Eroare la actualizarea preferințelor userului:", error);
  }
}

module.exports = { updateUserPreferences };
