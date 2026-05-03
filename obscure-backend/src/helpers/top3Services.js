const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Barber = require('../models/Barber');

async function updateBarberTopServices(barberId) {
    try {
      const topServices = await Appointment.aggregate([
        { $match: { barber: new mongoose.Types.ObjectId(barberId) } },
        { $group: { _id: "$service", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 3 },
        { $lookup: {
            from: "appointments", 
            localField: "_id",
            foreignField: "service",
            as: "allAppointments"
        }},
        { $addFields: {
            totalAppointments: { $size: "$allAppointments" },
            percentage: {
              $cond: [
                { $gt: [ { $size: "$allAppointments" }, 0 ] },
                { $multiply: [ { $divide: [ "$count", { $size: "$allAppointments" } ] }, 100 ] },
                0
              ]
            }
        }},
        { $project: { service: "$_id", count: 1, totalAppointments: 1, percentage: 1, _id: 0 } }
      ]);
  
      await Barber.findByIdAndUpdate(barberId, { topServices: topServices });
    } catch (error) {
      console.error("Eroare la actualizarea topServices:", error);
    }
  }
  
  module.exports = { updateBarberTopServices };