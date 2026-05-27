const express = require('express');
const router = express.Router();
const BookingController = require('../controllers/bookingController');

// IMPORTANT: /stats and /analytics MUST be defined BEFORE /:id
router.get('/stats',     BookingController.getStats);
router.get('/analytics', BookingController.getAnalytics);
router.get('/',          BookingController.getAll);
router.get('/:id',       BookingController.getOne);
router.post('/',         BookingController.create);
router.patch('/:id',     BookingController.update);
router.put('/:id',       BookingController.update);
router.delete('/:id',    BookingController.remove);

module.exports = router;
