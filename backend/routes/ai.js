const express = require('express');
const router = express.Router();
const AiController = require('../controllers/aiController');

router.post('/chat', AiController.chat);

module.exports = router;
