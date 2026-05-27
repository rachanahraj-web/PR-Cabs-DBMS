const express = require('express');
const router = express.Router();
const VehicleModel = require('../models/vehicleModel');

router.get('/', async (req, res) => {
  try {
    const vehicles = await VehicleModel.findAll();
    res.json({ success: true, data: vehicles });
  } catch (err) { res.status(500).json({ success: false, error: err.message }); }
});

module.exports = router;
