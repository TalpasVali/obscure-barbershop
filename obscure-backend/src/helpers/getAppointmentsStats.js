const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');

async function getAppointmentsStatsForBarber(barberId, granularity) {
  try {
    // Verificăm că ID-ul este valid
    if (!mongoose.Types.ObjectId.isValid(barberId)) {
      throw new Error('ID frizer invalid.');
    }

    let revenueStats, appointmentsStats;

    if (granularity === 'week') {
      // Calculăm intervalul săptămânii curente (considerăm că săptămâna începe luni)
      const now = new Date();
      const currentDay = now.getDay(); // 0 = duminică, 1 = luni, ..., 6 = sâmbătă
      const adjustedDay = currentDay === 0 ? 7 : currentDay; // tratăm duminica ca zi 7
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - adjustedDay + 1);
      startOfWeek.setHours(0, 0, 0, 0);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      // Revenue: includem doar programările care au trecut (dateTime <= now)
      let revStats = await Appointment.aggregate([
        {
          $match: {
            barber: new mongoose.Types.ObjectId(barberId),
            dateTime: { $gte: startOfWeek, $lte: now }
          }
        },
        {
          $lookup: {
            from: 'services',
            localField: 'service',
            foreignField: '_id',
            as: 'serviceDetails'
          }
        },
        { $unwind: '$serviceDetails' },
        {
          $group: {
            _id: { day: { $dayOfWeek: "$dateTime" } },
            totalRevenue: { $sum: "$serviceDetails.price" }
          }
        },
        { $sort: { "_id.day": 1 } }
      ]);

      // Appointment stats: includem toate programările din săptămâna curentă (fără filtrul de timp)
      let appStats = await Appointment.aggregate([
        {
          $match: {
            barber: new mongoose.Types.ObjectId(barberId),
            dateTime: { $gte: startOfWeek, $lte: endOfWeek }
          }
        },
        {
          $group: {
            _id: { day: { $dayOfWeek: "$dateTime" } },
            totalAppointments: { $sum: 1 }
          }
        },
        { $sort: { "_id.day": 1 } }
      ]);

      // Dorim să afișăm zilele în ordinea: luni (2), marți (3), ..., sâmbătă (7), duminică (1)
      const desiredOrder = [2, 3, 4, 5, 6, 7, 1];

      const revStatsMap = {};
      revStats.forEach(item => {
        revStatsMap[item._id.day] = item;
      });
      revenueStats = desiredOrder.map(dayNum => ({
        date:
          dayNum === 1 ? 'Duminică' :
          dayNum === 2 ? 'Luni' :
          dayNum === 3 ? 'Marți' :
          dayNum === 4 ? 'Miercuri' :
          dayNum === 5 ? 'Joi' :
          dayNum === 6 ? 'Vineri' :
          dayNum === 7 ? 'Sâmbătă' : dayNum,
        totalRevenue: revStatsMap[dayNum] ? revStatsMap[dayNum].totalRevenue : 0
      }));

      const appStatsMap = {};
      appStats.forEach(item => {
        appStatsMap[item._id.day] = item;
      });
      appointmentsStats = desiredOrder.map(dayNum => ({
        date:
          dayNum === 1 ? 'Sunday' :
          dayNum === 2 ? 'Monday' :
          dayNum === 3 ? 'Tuesday' :
          dayNum === 4 ? 'Wednesday' :
          dayNum === 5 ? 'Thursday' :
          dayNum === 6 ? 'Friday' :
          dayNum === 7 ? 'Saturday' : dayNum,
        totalAppointments: appStatsMap[dayNum] ? appStatsMap[dayNum].totalAppointments : 0
      }));

    } else if (granularity === 'month') {
      const now = new Date();
      const currentYear = now.getFullYear();

      // Revenue: includem doar programările care au trecut (dateTime <= now)
      let revStats = await Appointment.aggregate([
        {
          $match: {
            barber: new mongoose.Types.ObjectId(barberId),
            dateTime: {
              $gte: new Date(currentYear, 0, 1),
              $lte: now
            }
          }
        },
        {
          $lookup: {
            from: 'services',
            localField: 'service',
            foreignField: '_id',
            as: 'serviceDetails'
          }
        },
        { $unwind: '$serviceDetails' },
        {
          $group: {
            _id: { month: { $month: "$dateTime" } },
            totalRevenue: { $sum: "$serviceDetails.price" }
          }
        },
        { $sort: { "_id.month": 1 } }
      ]);

      // Appointment stats: includem toate programările din anul curent
      let appStats = await Appointment.aggregate([
        {
          $match: {
            barber: new mongoose.Types.ObjectId(barberId),
            dateTime: {
              $gte: new Date(currentYear, 0, 1),
              $lte: new Date(currentYear, 11, 31, 23, 59, 59, 999)
            }
          }
        },
        {
          $group: {
            _id: { month: { $month: "$dateTime" } },
            totalAppointments: { $sum: 1 }
          }
        },
        { $sort: { "_id.month": 1 } }
      ]);

      const revStatsMap = {};
      revStats.forEach(item => {
        revStatsMap[item._id.month] = item;
      });
      let filledRevStats = [];
      for (let m = 1; m <= 12; m++) {
        // Dacă luna este în viitor (mai mare decât luna curentă), setăm 0 pentru revenue
        if (m > now.getMonth() + 1) {
          filledRevStats.push({
            date: `${currentYear}-${m < 10 ? '0' + m : m}`,
            totalRevenue: 0
          });
        } else {
          filledRevStats.push({
            date: `${currentYear}-${m < 10 ? '0' + m : m}`,
            totalRevenue: revStatsMap[m] ? revStatsMap[m].totalRevenue : 0
          });
        }
      }
      revenueStats = filledRevStats;

      const appStatsMap = {};
      appStats.forEach(item => {
        appStatsMap[item._id.month] = item;
      });
      let filledAppStats = [];
      for (let m = 1; m <= 12; m++) {
        filledAppStats.push({
          date: `${currentYear}-${m < 10 ? '0' + m : m}`,
          totalAppointments: appStatsMap[m] ? appStatsMap[m].totalAppointments : 0
        });
      }
      appointmentsStats = filledAppStats;
    } else {
      throw new Error('Granulație invalidă. Folosește "week" sau "month".');
    }

    // Returnăm rezultatele separate
    return { revenueStats, appointmentsStats };

  } catch (err) {
    console.error('Eroare la getAppointmentsStatsForBarber:', err.message);
    throw err;
  }
}

module.exports = { getAppointmentsStatsForBarber };
