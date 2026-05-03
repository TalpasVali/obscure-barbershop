// src/utils/dateUtils.js

/**
 * Returnează { start, end } pe baza:
 *   period = 'today'|'this_week'|'this_month'|'this_year'|'custom'
 *   startDate/endDate (pentru custom)
 */
function getInterval({ period, startDate, endDate }) {
  const now = new Date();
  let start, end;

  switch (period) {
    case 'today':
      start = new Date(now);
      start.setHours(0,0,0,0);
      end   = new Date(now);
      end.setHours(23,59,59,999);
      break;

    case 'this_week':
      // considerăm săptămâna L-D (poți ajusta după nevoie)
      const dayOfWeek = now.getDay(); // 0-6, duminică=0
      const diffToMonday = (dayOfWeek + 6) % 7;
      start = new Date(now);
      start.setDate(now.getDate() - diffToMonday);
      start.setHours(0,0,0,0);
      end   = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23,59,59,999);
      break;

    case 'this_month':
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      start.setHours(0,0,0,0);
      end   = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      end.setHours(23,59,59,999);
      break;

    case 'this_year':
      start = new Date(now.getFullYear(), 0, 1);
      start.setHours(0,0,0,0);
      end   = new Date(now.getFullYear(), 11, 31);
      end.setHours(23,59,59,999);
      break;

    case 'custom':
      if (!startDate || !endDate) {
        throw new Error('Pentru period=custom trebuie să trimiți startDate și endDate');
      }
      start = new Date(startDate);
      start.setHours(0,0,0,0);
      end   = new Date(endDate);
      end.setHours(23,59,59,999);
      break;

    default:
      throw new Error(`Perioadă necunoscută: ${period}`);
  }

  return { start, end };
}

module.exports = { getInterval };
