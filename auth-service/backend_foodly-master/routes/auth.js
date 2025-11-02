const { Router } = require('express');
const authController = require('../controllers/authController');

const router = Router();
router.post('/login', authController.loginUser);
router.post('/register', authController.createUser);

module.exports = router;
