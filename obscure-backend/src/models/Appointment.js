const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  barber: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Barber',
    required: true
  },
  clientName: {
    type: String,
    required: true
  },
  clientPhone: {
    type: String,
    required: true
  },

  clientEmail: {
    type: String,
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },

  dateTime: {
    type: Date,
    required: true
  },

  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: true
  },
  reviewed: {
    type: Boolean,
    default: false
  }

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

appointmentSchema.virtual('active').get(function () {

  return this.dateTime.getTime() > new Date().getTime();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
