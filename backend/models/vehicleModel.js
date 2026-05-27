const { pool } = require('../config/db');

const VehicleModel = {
  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE is_active = TRUE');
    return rows.map(v => ({ ...v, base_fare: parseFloat(v.base_fare) }));
  },
};

module.exports = VehicleModel;
