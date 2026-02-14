const express = require('express');
const router = express.Router();
const schedulerController = require('../controllers/schedulerController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, schedulerController.createMessage);
router.get('/', authMiddleware, schedulerController.getMessages);
router.delete('/:id', authMiddleware, schedulerController.deleteMessage);

module.exports = router;
