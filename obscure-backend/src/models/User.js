const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "client", "barber"],
      default: "client",
    },
    preferences: {
      favoriteServices: {
        service: { type: String },
        count: { type: Number },
      },
      preferredBarber: {
        barber: { type: String },
        count: { type: Number },
      },
      preferredTimeSlots: {
        popularInterval: { type: String },
        popularHours: { type: String },
      },
      totalAppointments: {
        type: Number,
        default: 0,
      },

      averageRating: {
        type: Number
      },
    },
  },
  {
    timestamps: true,
  }
);


userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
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


userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
