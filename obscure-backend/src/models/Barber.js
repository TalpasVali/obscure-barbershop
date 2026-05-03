const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");

const barberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  password: {
    type: String,
    // required: true
  },

  phone: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  image: {
    data: Buffer,
    contentType: String,
  },

  reviewCount: {
    type: Number,
    default: 0
  },

  averageRating: {
    type: Number,
    default: 0
  },

  appointmentsCount: {
    type: Number,
    default: 0
  },

  managementRole: {
    type: String
  },

  role: {
    type: String,
    default: 'barber'
  },

  description: {
    type: String
  },

  totalAppointmentsToday: {
    type: Number,
    default: 0
  },

  totalRevenueToday: {
    type: Number,
    default: 0
  },

  topServices: [{
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service'
    },
    count: {
      type: Number,
      default: 0
    },
    totalAppointments: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    }
  }]
}, {
});


barberSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

barberSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Barber', barberSchema);
