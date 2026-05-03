const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Barber = require('../models/Barber');
const { updateBarberTopServices } = require('../helpers/top3Services');



exports.getUpcomingAppointments = async (req, res) => {
  try {
    const { barberId } = req.params;
    if (!barberId) {
      return res.status(400).json({ message: "barberId este necesar" });
    }

    const now = new Date();

    const upcomingAppointments = await Appointment.find({
      barber: barberId,
      dateTime: { $gt: now }
    })
      .sort({ dateTime: 1 })
      .limit(3)
      .populate('service', 'name price description')
      .populate('barber', 'name email');

    res.status(200).json(upcomingAppointments);
  } catch (error) {
    console.error("Eroare la preluarea programărilor viitoare:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {

    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getAppointments' });
  }
};


exports.getAppointmetsByUserId = async (req, res) => {
  try {
    const { id } = req.params;
    const appointments = await Appointment.find({ user: id });

    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getAppointments' });
  }
}

exports.getAppointmentsByBarberId = async (req, res) => {
  try {
    const { id } = req.params;
    const appointments = await Appointment.find({ barber: id });

    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la getAppointments' });
  }
}

exports.createAppointment = async (req, res) => {
  try {
    const { barber, clientName, dateTime, service, clientEmail, clientPhone, user } = req.body.appointments;


    const barberUser = await Barber.findById(barber).select('-image');

    if (!barberUser) {
      return res.status(400).json({ message: 'User inexistent sau nu e barber' });
    }


    const conflict = await Appointment.findOne({ barber: barber, dateTime });
    if (conflict) {
      return res.status(400).json({ message: 'Interval deja ocupat' });
    }

    const newAppointment = new Appointment({
      barber: barber,
      clientName,
      dateTime,
      service,
      clientEmail,
      clientPhone,
      user
    });
    await newAppointment.save();


    barberUser.appointmentsCount = await Appointment.countDocuments({ barber: barber });
    await barberUser.save();

    await updateBarberTopServices(barber);

    res.status(201).json({ message: 'Programarea a fost creata cu succes', newAppointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la createAppointment' });
  }
};


exports.cancelAppointment = async (req, res) => {
  try {
    const { barberId } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Programare inexistentă' });
    }


    await appointment.remove();

    const barberUser = await Barber.findById(barberId);
    if (barberUser) {
      barberUser.appointmentsCount = await Appointment.countDocuments({ barber: barberId });
      await barberUser.save();
    }

    await updateBarberTopServices(barberId);

    res.json({ message: 'Programare anulată cu succes' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Eroare la cancelAppointment' });
  }
};
