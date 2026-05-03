const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const serviceRoutes = require('./src/routes/serviceRoutes');
const availabilityRoutes = require('./src/routes/availabilityRoutes')
const barberRoutes = require('./src/routes/barberRoutes')
const reviewRoutes = require('./src/routes/reviewRoutes')
const appointmentsStatsRoutes = require('./src/routes/appointmentsStatsRoutes')
const imageRoutes = require('./src/routes/imageRoutes')
const statisticsRoutes = require('./src/routes/statisticsRoutes')

require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:4200', }));

// Middleware pentru parsarea JSON
app.use(express.json());

// Conectare la MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('Conectat la MongoDB'))
  .catch(err => console.error('Eroare la conectare:', err));

// Montăm rutele
app.use('/api/auth', authRoutes);
app.use('/api/barbers', barberRoutes)
app.use('/api/appointments', appointmentRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/availability', availabilityRoutes);
app.use('/api/reviews', reviewRoutes)
app.use('/api/stats', appointmentsStatsRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/admin/stats', statisticsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serverul rulează pe portul ${PORT}`);
});
