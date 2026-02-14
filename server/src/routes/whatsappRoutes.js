const express = require('express');
const router = express.Router();
const whatsappController = require('../controllers/whatsappController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/status', authMiddleware, whatsappController.getStatus);
router.post('/connect', authMiddleware, whatsappController.initializeSession);
router.post('/logout', authMiddleware, whatsappController.logout);

module.exports = router;
