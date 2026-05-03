const Appointment = require("../models/Appointment");
const { getInterval } = require("../helpers/dateUtils");

async function getRevenueStats(query) {
  const { start, end } = getInterval(query);

  const diffMs = end.getTime() - start.getTime() + 1;
  const prevStart = new Date(start.getTime() - diffMs);
  const prevEnd   = new Date(end.getTime()   - diffMs);

  const currArr = await Appointment.aggregate([
    { $match: { dateTime: { $gte: start, $lt: end } } },
    { $lookup:{
        from: 'services',
        localField: 'service',
        foreignField: '_id',
        as: 'svc'
    }},
    { $unwind: '$svc' },
    { $group:{
        _id: null,
        totalRevenue:      { $sum: '$svc.price' },
        totalAppointments: { $sum: 1 },
        distinctClients:   { $addToSet: '$clientPhone' }
    }},
    { $project:{
        _id: 0,
        totalRevenue: 1,
        totalAppointments: 1,
        clientCount: { $size: '$distinctClients' }
    }}
  ]);
  const curr = currArr[0] || {
    totalRevenue: 0,
    totalAppointments: 0,
    clientCount: 0
  };
  const prevArr = await Appointment.aggregate([
    { $match: { dateTime: { $gte: prevStart, $lt: prevEnd } } },
    { $lookup:{
        from: 'services',
        localField: 'service',
        foreignField: '_id',
        as: 'svc'
    }},
    { $unwind: '$svc' },
    { $group:{
        _id: null,
        totalRevenue:      { $sum: '$svc.price' },
        totalAppointments: { $sum: 1 },
        distinctClients:   { $addToSet: '$clientPhone' }
    }},
    { $project:{
        _id: 0,
        totalRevenue: 1,
        totalAppointments: 1,
        clientCount: { $size: '$distinctClients' }
    }}
  ]);
  const prevStats = prevArr[0] || {
    totalRevenue: 0,
    totalAppointments: 0,
    clientCount: 0
  };

  const pct = (curr, prev) => {
    if (prev > 0) {
      return Math.round(((curr - prev) / prev) * 10000) / 100;
    } else if (prev === 0 && curr > 0) {
      return 100;
    } else if (prev > 0 && curr === 0) {
      return -100;
    } else {
      return 0;
    }
  };

  return {
    start,
    end,
    totalRevenue:          curr.totalRevenue,
    revenueChangePct:      pct(curr.totalRevenue, prevStats.totalRevenue),
    totalAppointments:     curr.totalAppointments,
    appointmentsChangePct: pct(curr.totalAppointments, prevStats.totalAppointments),
    clientCount:           curr.clientCount,
    clientsChangePct:      pct(curr.clientCount, prevStats.clientCount),
    avgRevenuePerAppointment: curr.totalAppointments > 0
      ? Math.round((curr.totalRevenue / curr.totalAppointments) * 100) / 100
      : 0,
    avgRevenueChangePct: pct(
      curr.totalAppointments > 0
        ? curr.totalRevenue / curr.totalAppointments
        : 0,
      prevStats.totalAppointments > 0
        ? prevStats.totalRevenue / prevStats.totalAppointments
        : 0
    )
  };
}

async function getMonthlyEvolution(query) {
  const period = query.period || 'this_month';
  const { start, end } = getInterval(query);

  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  if (period === 'today') {
    const raw = await Appointment.aggregate([
      { $match: { dateTime: { $gte:start, $lt:end } } },
      { $lookup:{ from:'services', localField:'service', foreignField:'_id', as:'svc' } },
      { $unwind:'$svc' },
      { $group:{
          _id:{ $dateToString:{ format:'%H', date:'$dateTime', timezone:'Europe/Bucharest' } },
          revenue:{ $sum:'$svc.price' }
      }},
      { $sort:{ '_id':1 } }
    ]);
    const map = raw.reduce((m,{_id,revenue})=>(m[_id]=revenue,m),{});
    const result = {};
    for(let h=9; h<=18; h++){
      const hh = String(h).padStart(2,'0');
      result[`${hh}:00`] = map[hh] || 0;
    }
    return result;
  }

  const daily = await Appointment.aggregate([
    { $match: { dateTime: { $gte:start, $lt:end } } },
    { $lookup:{ from:'services', localField:'service', foreignField:'_id', as:'svc' } },
    { $unwind:'$svc' },
    { $group:{
        _id:{
          year:  { $year:'$dateTime' },
          month: { $month:'$dateTime' },
          day:   { $dayOfMonth:'$dateTime' }
        },
        revenue:{ $sum:'$svc.price' }
    }},
    { $project:{
        _id:0,
        dateStr:{ $dateToString:{
          format:'%Y-%m-%d',
          date:{ $dateFromParts:{
            year:'$_id.year', month:'$_id.month', day:'$_id.day'
          }},
          timezone:'Europe/Bucharest'
        }},
        revenue:1
    }},
    { $sort:{ dateStr:1 } }
  ]);
  const dailyMap = daily.reduce((m,{dateStr,revenue})=>(m[dateStr]=revenue,m),{});

  const result = {};
  const cur = new Date(start);
  cur.setHours(0,0,0,0);
  const last = new Date(end);
  last.setHours(0,0,0,0);

  while (cur <= last) {
    const yyyy = cur.getFullYear();
    const mm   = String(cur.getMonth()+1).padStart(2,'0');
    const dd   = String(cur.getDate()).padStart(2,'0');
    const keyDate = `${yyyy}-${mm}-${dd}`;

    let label;
    if (period === 'this_week') {
      label = cur.toLocaleDateString('en-US', { weekday:'long', timeZone:'Europe/Bucharest' });
    } else if (period === 'this_month') {
      // MM-DD
      label = `${mm}-${dd}`;
    } else if (period === 'this_year') {
      break;
    } else {
      label = keyDate;
    }

    result[label] = dailyMap[keyDate] || 0;
    cur.setDate(cur.getDate()+1);
  }

  if (period === 'this_year') {
    const rawMon = await Appointment.aggregate([
      { $match: { dateTime:{ $gte:start, $lt:end } } },
      { $lookup:{ from:'services', localField:'service', foreignField:'_id', as:'svc' } },
      { $unwind:'$svc' },
      { $group:{
          _id:{ month:{ $month:'$dateTime' } },
          revenue:{ $sum:'$svc.price' }
      }},
      { $project:{ _id:0, month:'$_id.month', revenue:1 } },
      { $sort:{ month:1 } }
    ]);
    const monthMap = rawMon.reduce((m,{month,revenue})=>(m[month]=revenue,m),{});
    const yearRes = {};
    for (let m=1; m<=12; m++) {
      yearRes[ monthNames[m-1] ] = monthMap[m] || 0;
    }
    return yearRes;
  }

  return result;
}

async function getClientsStats() {

  const { start, end } = getInterval({ period: 'this_month' });
  const diffMs = end.getTime() - start.getTime() + 1;
  const prevStart = new Date(start.getTime() - diffMs);
  const prevEnd   = new Date(end.getTime()   - diffMs);

  const pct = (curr, prev) => {
    if (prev > 0) {
      return Math.round(((curr - prev) / prev) * 10000) / 100;
    } else if (prev === 0 && curr > 0) {
      return 100;
    } else if (prev > 0 && curr === 0) {
      return -100;
    } else {
      return 0;
    }
  };

  const phonesCurr = await Appointment.distinct('clientPhone', {
    dateTime: { $gte: start, $lt: end }
  });
  const totalClients        = phonesCurr.length;
  const [{ newCount = 0 } = {}] = await Appointment.aggregate([
    { $group: {
        _id: '$clientPhone',
        firstDate: { $min: '$dateTime' }
    }},
    { $match: { firstDate: { $gte: start, $lt: end } } },
    { $count: 'newCount' }
  ]);
  const newClients           = newCount;
  const returningClients     = totalClients - newClients;

  const phonesPrev = await Appointment.distinct('clientPhone', {
    dateTime: { $gte: prevStart, $lt: prevEnd }
  });
  const totalClientsPrev     = phonesPrev.length;
  const [{ newCount: newPrev = 0 } = {}] = await Appointment.aggregate([
    { $group: {
        _id: '$clientPhone',
        firstDate: { $min: '$dateTime' }
    }},
    { $match: { firstDate: { $gte: prevStart, $lt: prevEnd } } },
    { $count: 'newCount' }
  ]);
  const returningClientsPrev = totalClientsPrev - newPrev;

  const percentNewClients      = totalClients > 0 
    ? Math.round((newClients / totalClients) * 10000) / 100
    : 0;
  const percentReturningClients = totalClients > 0
    ? Math.round((returningClients / totalClients) * 10000) / 100
    : 0;
  const returningClientsChangePct =
    pct(returningClients, returningClientsPrev);

  return {
    totalClients,
    newClients,
    returningClients,
    percentNewClients,
    percentReturningClients,
    returningClientsChangePct
  };
}

async function getBarbersPerformance(query) {
  const { start, end } = getInterval(query);
  const msPerDay = 1000 * 60 * 60 * 24;
  const days = Math.ceil((end.getTime() - start.getTime()) / msPerDay);
  const totalAvailable = days * 9 * 60; 


  const data = await Appointment.aggregate([
    { $match: { dateTime: { $gte: start, $lt: end } } },
    { $lookup: {
        from: 'services',
        localField: 'service',
        foreignField: '_id',
        as: 'svc'
    }},
    { $unwind: '$svc' },
    { $group: {
        _id: '$barber',
        totalRevenue:      { $sum: '$svc.price' },
        appointmentsCount: { $sum: 1 },
        totalOccupiedMins: { $sum: '$svc.duration' }
    }},
    { $lookup: {
        from: 'barbers',
        localField: '_id',
        foreignField: '_id',
        as: 'barberInfo'
    }},
    { $unwind: '$barberInfo' },
    { $project: {
        _id: 0,
        barberId:          '$_id',
        barberName:        '$barberInfo.name',
        totalRevenue:      1,
        appointmentsCount: 1,
        totalOccupiedMins: 1,
        occupiedPercentage: {
          $multiply: [
            { $divide: ['$totalOccupiedMins', totalAvailable] },
            100
          ]
        },
        freePercentage: {
          $subtract: [
            100,
            { $multiply: [
                { $divide: ['$totalOccupiedMins', totalAvailable] },
                100
            ]}
          ]
        }
    }}
  ]);

  return data;
}

async function getHourlyHeatmapCurrentWeek() {
  const now = new Date();
  const isoDay = now.getUTCDay() === 0 ? 7 : now.getUTCDay();
  const monday = new Date(Date.UTC(
    now.getFullYear(), now.getMonth(), now.getDate() - (isoDay - 1), 0,0,0
  ));
  const sunday = new Date(Date.UTC(
    now.getFullYear(), now.getMonth(), now.getDate() + (7 - isoDay), 23,59,59,999
  ));

  const pipeline = [
    { $match: { dateTime: { $gte: monday, $lte: sunday } } },
    {
      $lookup: {
        from: "services",
        localField: "service",
        foreignField: "_id",
        as: "svc"
      }
    },
    { $unwind: "$svc" },
    {
      $addFields: {
        endDateTime: { $add: ["$dateTime", { $multiply: ["$svc.duration", 60000] }] },
        dayOfWeek: { $isoDayOfWeek: "$dateTime" }
      }
    },
    {
      $addFields: {
        clampStart: {
          $max: [
            "$dateTime",
            { $dateFromParts: {
                year: { $year: "$dateTime" },
                month: { $month: "$dateTime" },
                day: { $dayOfMonth: "$dateTime" },
                hour: 9, minute: 0, second: 0
              }
            }
          ]
        },
        clampEnd: {
          $min: [
            "$endDateTime",
            { $dateFromParts: {
                year: { $year: "$dateTime" },
                month: { $month: "$dateTime" },
                day: { $dayOfMonth: "$dateTime" },
                hour: 18, minute: 0, second: 0
              }
            }
          ]
        }
      }
    },
    { $project: { dayOfWeek:1, clampStart:1, clampEnd:1, hours: { $range: [9,18] } } },
    { $unwind: "$hours" },
    {
      $addFields: {
        slotStart: {
          $dateFromParts: {
            year: { $year: "$clampStart" },
            month: { $month: "$clampStart" },
            day: { $dayOfMonth: "$clampStart" },
            hour: "$hours", minute:0, second:0
          }
        },
        slotEnd: {
          $dateFromParts: {
            year: { $year: "$clampStart" },
            month: { $month: "$clampStart" },
            day: { $dayOfMonth: "$clampStart" },
            hour: { $add: ["$hours",1] },
            minute:0, second:0
          }
        }
      }
    },
    {
      $addFields: {
        overlap: {
          $divide: [
            { $max: [0, { $subtract: [ { $min: ["$clampEnd","$slotEnd"] }, { $max: ["$clampStart","$slotStart"] } ] }] },
            60000
          ]
        }
      }
    },
    { $match: { overlap: { $gt: 0 } } },
    {
      $group: {
        _id: { day: "$dayOfWeek", hour: "$hours", apptId: "$_id" }
      }
    },
    {
      $group: {
        _id: { day: "$_id.day", hour: "$_id.hour" },
        clients: { $sum: 1 }
      }
    },
    { $sort: { "_id.day": 1, "_id.hour": 1 } }
  ];

  const raw = await Appointment.aggregate(pipeline);
  const matrix = Array.from({ length: 7 }, () => Array(9).fill(0));
  raw.forEach(({ _id:{day,hour}, clients }) => {
    matrix[day-1][hour-9] = clients;
  });

  return {
    dateLabels: Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday.getTime() + i*24*60*60*1000);
      return d.toISOString().slice(0,10);
    }),
    hourLabels: Array.from({ length: 9 }, (_, i) => `${(9+i).toString().padStart(2,"0")}:00`),
    data: matrix
  };
}

async function getServicesPopularity() {
  const { start, end } = getInterval({ period: 'this_month' });

  const [{ totalRevenue = 0 } = {}] = await Appointment.aggregate([
    { $match: { dateTime: { $gte: start, $lt: end } } },
    { $lookup: {
        from: 'services',
        localField: 'service',
        foreignField: '_id',
        as: 'svc'
    }},
    { $unwind: '$svc' },
    { $group: {
        _id: null,
        totalRevenue: { $sum: '$svc.price' }
    }},
    { $project: { _id: 0, totalRevenue: 1 } }
  ]);
  const stats = await Appointment.aggregate([
    { $match: { dateTime: { $gte: start, $lt: end } } },
    { $lookup: {
        from: 'services',
        localField: 'service',
        foreignField: '_id',
        as: 'svc'
    }},
    { $unwind: '$svc' },
    { $group: {
        _id: '$service',
        count:   { $sum: 1 },
        revenue: { $sum: '$svc.price' }
    }},
    { $lookup: {
        from: 'services',
        localField: '_id',
        foreignField: '_id',
        as: 'serviceInfo'
    }},
    { $unwind: '$serviceInfo' },
    { $project: {
        _id:         0,
        serviceId:   '$_id',
        serviceName: '$serviceInfo.name',
        count:       1,
        revenue:     1
    }},
    { $sort: { count: -1 } }
  ]);

  const topServicesByCount = stats.slice(0, 3).map(item => ({
    serviceId:   item.serviceId,
    serviceName: item.serviceName,
    count:       item.count,
    revenue:     item.revenue,
    revenuePct:  totalRevenue > 0
      ? Math.round((item.revenue / totalRevenue) * 10000) / 100
      : 0
  }));



  return {
    topServicesByCount
  };
}


module.exports = {
  getRevenueStats,
  getMonthlyEvolution,
  getClientsStats,
  getBarbersPerformance,
  getHourlyHeatmapCurrentWeek,
  getServicesPopularity
};
