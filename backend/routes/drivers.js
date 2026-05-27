const express = require('express');
const router = express.Router();
const DriverController = require('../controllers/driverController');

router.get('/',       DriverController.getAll);
router.get('/:id',    DriverController.getOne);
router.post('/',      DriverController.create);
router.patch('/:id',  DriverController.update);
router.delete('/:id', DriverController.remove);

module.exports = router;
