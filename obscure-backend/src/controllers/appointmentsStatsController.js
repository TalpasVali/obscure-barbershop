const { getAppointmentsStatsForBarber } = require('../helpers/getAppointmentsStats');

exports.getStats = async (req, res) => {
    try {
        const { barberId, granularity } = req.params; // barberId și granularity ("day", "week", "month")
        const { revenueStats, appointmentsStats } = await getAppointmentsStatsForBarber(barberId, granularity);
        res.json({ barberId, granularity, revenueStats, appointmentsStats });
      } catch (err) {
        console.error("Eroare la obținerea statisticilor pentru barber:", err);
        res.status(500).json({ error: 'Eroare la obținerea statisticilor' });
      }
}