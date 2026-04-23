const express = require('express');
const router = express.Router();
const logger = require('../middleware/logger');
const {registerData , loginUser} = require('../controllers/authController')



router.post('/register', registerData);
router.post('/login', loginUser );

module.exports = router;