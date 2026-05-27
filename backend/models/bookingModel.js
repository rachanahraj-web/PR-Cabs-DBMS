const { pool } = require('../config/db');

const serialize = (b) => ({
  id:             b.id,
  userName:       b.user_name,
  phone:          b.phone,
  email:          b.email || '',
  pickupLocation: b.pickup_location,
  destination:    b.destination,
  rideDate:       b.ride_date,
  rideTime:       b.ride_time,
  vehicleType:    b.vehicle_type,
  fare:           parseFloat(b.fare),
  status:         b.status,
  notes:          b.notes || '',
  createdAt:      b.created_at,
  updatedAt:      b.updated_at,
});

const BookingModel = {
  async findAll(filters = {}) {
    let q = 'SELECT * FROM bookings WHERE 1=1';
    const p = [];
    if (filters.date && filters.date !== 'all') { q += ' AND ride_date = ?'; p.push(filters.date); }
    if (filters.status) { q += ' AND status = ?'; p.push(filters.status); }
    if (filters.vehicleType) { q += ' AND vehicle_type = ?'; p.push(filters.vehicleType); }
    if (filters.search) {
      const s = `%${filters.search}%`;
      q += ' AND (user_name LIKE ? OR phone LIKE ? OR pickup_location LIKE ? OR destination LIKE ? OR email LIKE ?)';
      p.push(s, s, s, s, s);
    }
    q += ' ORDER BY created_at DESC';
    if (filters.limit) { q += ' LIMIT ?'; p.push(parseInt(filters.limit)); }
    const [rows] = await pool.execute(q, p);
    return rows.map(serialize);
  },

  async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [id]);
    return rows.length ? serialize(rows[0]) : null;
  },

  async create(data) {
    const { userName, phone, email, pickupLocation, destination, rideDate, rideTime, vehicleType, fare, notes } = data;
    const [result] = await pool.execute(
      'INSERT INTO bookings (user_name,phone,email,pickup_location,destination,ride_date,ride_time,vehicle_type,fare,notes) VALUES (?,?,?,?,?,?,?,?,?,?)',
      [userName, phone, email||null, pickupLocation, destination, rideDate, rideTime, vehicleType, fare, notes||null]
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    const colMap = { userName:'user_name', phone:'phone', email:'email', pickupLocation:'pickup_location', destination:'destination', rideDate:'ride_date', rideTime:'ride_time', vehicleType:'vehicle_type', fare:'fare', status:'status', notes:'notes' };
    const fields = [], params = [];
    for (const [k, col] of Object.entries(colMap)) {
      if (data[k] !== undefined) { fields.push(`${col} = ?`); params.push(data[k]); }
    }
    if (!fields.length) throw new Error('No fields to update');
    params.push(id);
    await pool.execute(`UPDATE bookings SET ${fields.join(', ')} WHERE id = ?`, params);
    return this.findById(id);
  },

  async delete(id) {
    const [result] = await pool.execute('DELETE FROM bookings WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async getStats() {
    const [all] = await pool.execute('SELECT * FROM bookings');
    const today    = all.filter(b => b.ride_date === 'today');
    const tomorrow = all.filter(b => b.ride_date === 'tomorrow');
    const completed = all.filter(b => b.status === 'completed');
    const pending   = all.filter(b => b.status === 'pending');
    const cancelled = all.filter(b => b.status === 'cancelled');
    const earningsToday    = today.filter(b => b.status === 'completed').reduce((s, b) => s + parseFloat(b.fare), 0);
    const earningsTomorrow = tomorrow.filter(b => b.status === 'completed').reduce((s, b) => s + parseFloat(b.fare), 0);
    const totalEarnings    = completed.reduce((s, b) => s + parseFloat(b.fare), 0);
    return {
      totalRides: all.length, totalToday: today.length, totalTomorrow: tomorrow.length,
      completedRides: completed.length, pendingRides: pending.length, cancelledRides: cancelled.length,
      earningsToday: Math.round(earningsToday * 100) / 100,
      earningsTomorrow: Math.round(earningsTomorrow * 100) / 100,
      totalEarnings: Math.round(totalEarnings * 100) / 100,
    };
  },

  async getAnalytics() {
    const [all] = await pool.execute('SELECT * FROM bookings');
    const vehicleMap = {}, statusMap = {}, dailyMap = {};
    for (const b of all) {
      vehicleMap[b.vehicle_type] = (vehicleMap[b.vehicle_type] || 0) + 1;
      statusMap[b.status] = (statusMap[b.status] || 0) + 1;
      const date = new Date(b.created_at).toISOString().split('T')[0];
      if (!dailyMap[date]) dailyMap[date] = { count: 0, earnings: 0 };
      dailyMap[date].count++;
      if (b.status === 'completed') dailyMap[date].earnings += parseFloat(b.fare);
    }
    return {
      vehicleDistribution: Object.entries(vehicleMap).map(([vehicleType, count]) => ({ vehicleType, count })),
      statusBreakdown:     Object.entries(statusMap).map(([status, count]) => ({ status, count })),
      dailyBookings:       Object.entries(dailyMap).sort(([a],[b]) => a.localeCompare(b)).map(([date, v]) => ({ date, ...v })),
    };
  },
};

module.exports = BookingModel;
