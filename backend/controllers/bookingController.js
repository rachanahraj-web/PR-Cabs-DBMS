const BookingModel = require('../models/bookingModel');
const { VEHICLE_FARES } = require('../config/constants');

const BookingController = {
  async getAll(req, res) {
    try {
      const bookings = await BookingModel.findAll(req.query);
      res.json({ success: true, data: bookings, count: bookings.length });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async getOne(req, res) {
    try {
      const booking = await BookingModel.findById(req.params.id);
      if (!booking) return res.status(404).json({ success: false, error: 'Booking not found' });
      res.json({ success: true, data: booking });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async create(req, res) {
    try {
      const { userName, phone, email, pickupLocation, destination, rideDate, rideTime, vehicleType, notes } = req.body;
      if (!userName || !phone || !pickupLocation || !destination || !rideDate || !rideTime || !vehicleType)
        return res.status(400).json({ success: false, error: 'Missing required fields: userName, phone, pickupLocation, destination, rideDate, rideTime, vehicleType' });
      if (!['today','tomorrow'].includes(rideDate))
        return res.status(400).json({ success: false, error: 'rideDate must be "today" or "tomorrow"' });
      const fare = VEHICLE_FARES[vehicleType];
      if (!fare) return res.status(400).json({ success: false, error: 'Invalid vehicleType. Must be: scooter, mini, sedan, suv' });
      const booking = await BookingModel.create({ userName, phone, email, pickupLocation, destination, rideDate, rideTime, vehicleType, fare, notes });
      res.status(201).json({ success: true, data: booking, message: 'Booking created successfully' });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async update(req, res) {
    try {
      const booking = await BookingModel.findById(req.params.id);
      if (!booking) return res.status(404).json({ success: false, error: 'Booking not found' });
      const updated = await BookingModel.update(req.params.id, req.body);
      res.json({ success: true, data: updated, message: 'Booking updated successfully' });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async remove(req, res) {
    try {
      const deleted = await BookingModel.delete(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, error: 'Booking not found' });
      res.json({ success: true, message: 'Booking deleted successfully' });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async getStats(req, res) {
    try {
      const stats = await BookingModel.getStats();
      res.json({ success: true, data: stats });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async getAnalytics(req, res) {
    try {
      const analytics = await BookingModel.getAnalytics();
      res.json({ success: true, data: analytics });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },
};

module.exports = BookingController;
