const Appointment = require("../models/Appointment");
const Barber = require("../models/Barber");
const mongoose = require("mongoose");
const Service = require("../models/Service");

async function updateBarberStats(barberId) {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const stats = await Appointment.aggregate([
      {
        $match: {
          dateTime: { $gte: startOfDay, $lte: endOfDay },
        },
      },
      {
        $lookup: {
          from: "services",
          localField: "service",
          foreignField: "_id",
          as: "serviceDetails",
        },
      },
      { $unwind: "$serviceDetails" },
      {
        $group: {
          _id: "$barber",
          totalRevenueToday: { $sum: "$serviceDetails.price" },
          totalAppointmentsToday: { $sum: 1 },
        },
      },
    ]);

    // Dacă există statistici, le actualizăm
    if (stats.length > 0) {
      await Barber.findByIdAndUpdate(barberId, {
        $set: {
          totalRevenueToday: stats[0].totalRevenueToday || 0,
          totalAppointmentsToday: stats[0].totalAppointmentsToday || 0,
        },
      });
    } else {
      // Nicio programare azi – putem reseta valorile sau sărim peste
      await Barber.findByIdAndUpdate(barberId, {
        $set: {
          totalRevenueToday: 0,
          totalAppointmentsToday: 0,
        },
      });
    }
  } catch (err) {
    console.error("Eroare la actualizarea statisticilor barber:", err);
    throw err;
  }
}


/**
 * Returnează distribuția serviciilor pentru un barber pe ultima săptămână sau ultimul lună.
 * @param {String} barberId    - ObjectId string al barber-ului.
 * @param {String} period      - 'week' sau 'month'
 * @returns {Promise<Array<{ serviceType: string, count: number, percentage: number }>>}
 */
async function getDistributionForBarber(barberId, period) {
  const barberObjectId = new mongoose.Types.ObjectId(barberId);

  // Calculăm intervalul
  const now = new Date();
  let startDate;
  if (period === 'week') {
    startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  } else if (period === 'month') {
    startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  } else {
    throw new Error('Period invalid');
  }

  // Filter pe barber + dateTime între startDate și now
  const match = {
    barber: barberObjectId,
    dateTime: { $gte: startDate, $lte: now }
  };

  const pipeline = [
    { $match: match },
    {
      $group: {
        _id: '$service',
        count: { $sum: 1 }
      }
    },
    // Dacă vrei numele/alte detalii ale serviciului
    {
      $lookup: {
        from: 'services',
        localField: '_id',
        foreignField: '_id',
        as: 'serviceDetails'
      }
    },
    { $unwind: '$serviceDetails' },
    {
      $project: {
        _id: 0,
        serviceType: '$serviceDetails.name', // sau cum se numește câmpul tău
        count: 1
      }
    }
  ];

  const results = await Appointment.aggregate(pipeline);
  const total = results.reduce((sum, r) => sum + r.count, 0);

  return results.map(r => ({
    serviceType: r.serviceType,
    count: r.count,
    percentage: total > 0
      ? Math.round((r.count / total) * 10000) / 100
      : 0
  }));
}

module.exports = { updateBarberStats, getDistributionForBarber };
