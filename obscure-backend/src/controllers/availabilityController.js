



const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const Barber = require('../models/Barber');

exports.getAvailability = async (req, res) => {
  try {
    const { barberId } = req.params;
    const { date, serviceId } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Lipsește parametrul date' });
    }

    const [year, month, day] = date.split('-').map(Number);
    if (!year || !month || !day) {
      return res.status(400).json({ message: 'Dată invalidă (format YYYY-MM-DD)' });
    }

    const selectedDate = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));

    const barber = await Barber.findById(barberId).select('-image');
    if (!barber) {
      return res.status(404).json({ message: 'Frizer inexistent' });
    }

    let duration = 30;
    if (serviceId) {
      const service = await Service.findById(serviceId);
      if (!service) {
        return res.status(404).json({ message: 'Serviciu inexistent' });
      }
      duration = service.duration;
    }

    const startOfDay = new Date(year, month - 1, day, 9, 0, 0);
    const endOfDay = new Date(year, month - 1, day, 18, 0, 0);

    const existingAppointments = await Appointment.find({
      barber: barberId,
      dateTime: { $gte: startOfDay, $lte: endOfDay }
    });

    const freeSlots = generateFreeSlotsFromAppointments(existingAppointments, startOfDay, endOfDay, duration);

    res.json(freeSlots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getAvailability' });
  }
};


function generateFreeSlotsFromAppointments(appointments, dayStart, dayEnd, duration) {
  const freeSlots = [];

  const sorted = appointments
    .map(appt => {
      const start = new Date(appt.dateTime);
      const dur = appt.duration || 30;
      const end = new Date(start.getTime() + dur * 60000);
      return { start, end };
    })
    .sort((a, b) => a.start - b.start);

  let current = new Date(dayStart);

  for (let i = 0; i <= sorted.length; i++) {
    const nextAppointment = sorted[i];
    const nextStart = nextAppointment ? nextAppointment.start : dayEnd;

    while (current.getTime() + duration * 60000 <= nextStart.getTime()) {
      const slotStart = new Date(current);
      const slotEnd = new Date(current.getTime() + duration * 60000);

      if (slotEnd <= dayEnd) {
        freeSlots.push(formatSlot({ start: slotStart, end: slotEnd }));
      }

      current = slotEnd;
    }

    if (nextAppointment) {
      current = new Date(Math.max(current.getTime(), nextAppointment.end.getTime()));
    }
  }

  return freeSlots;
}


function formatSlot(slot) {
  const sh = String(slot.start.getHours()).padStart(2, '0');
  const sm = String(slot.start.getMinutes()).padStart(2, '0');
  return `${sh}:${sm}`;
}

