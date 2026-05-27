const { pool } = require('../config/db');

const DriverModel = {
  async findAll() {
    const [rows] = await pool.execute('SELECT * FROM drivers ORDER BY name ASC');
    return rows;
  },
  async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM drivers WHERE id = ?', [id]);
    return rows[0] || null;
  },
  async create(data) {
    const { name, phone, vehicleType, licenseNo, rating } = data;
    const [result] = await pool.execute(
      'INSERT INTO drivers (name,phone,vehicle_type,license_no,rating) VALUES (?,?,?,?,?)',
      [name, phone, vehicleType, licenseNo, rating || 4.5]
    );
    return this.findById(result.insertId);
  },
  async update(id, data) {
    const colMap = { name:'name', phone:'phone', vehicleType:'vehicle_type', licenseNo:'license_no', isAvailable:'is_available', rating:'rating' };
    const fields = [], params = [];
    for (const [k, col] of Object.entries(colMap)) {
      if (data[k] !== undefined) { fields.push(`${col} = ?`); params.push(data[k]); }
    }
    if (!fields.length) return this.findById(id);
    params.push(id);
    await pool.execute(`UPDATE drivers SET ${fields.join(', ')} WHERE id = ?`, params);
    return this.findById(id);
  },
  async delete(id) {
    const [r] = await pool.execute('DELETE FROM drivers WHERE id = ?', [id]);
    return r.affectedRows > 0;
  },
};

module.exports = DriverModel;
