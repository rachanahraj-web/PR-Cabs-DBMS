const DriverModel = require('../models/driverModel');

const DriverController = {
  async getAll(req, res) {
    try {
      const drivers = await DriverModel.findAll();
      res.json({ success: true, data: drivers });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
  async getOne(req, res) {
    try {
      const driver = await DriverModel.findById(req.params.id);
      if (!driver) return res.status(404).json({ success: false, error: 'Driver not found' });
      res.json({ success: true, data: driver });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
  async create(req, res) {
    try {
      const driver = await DriverModel.create(req.body);
      res.status(201).json({ success: true, data: driver });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
  async update(req, res) {
    try {
      const driver = await DriverModel.update(req.params.id, req.body);
      if (!driver) return res.status(404).json({ success: false, error: 'Driver not found' });
      res.json({ success: true, data: driver });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
  async remove(req, res) {
    try {
      const ok = await DriverModel.delete(req.params.id);
      if (!ok) return res.status(404).json({ success: false, error: 'Driver not found' });
      res.json({ success: true, message: 'Driver deleted' });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
};

module.exports = DriverController;
