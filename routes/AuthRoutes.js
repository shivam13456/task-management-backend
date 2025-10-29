const express = require('express')
const router = express.Router()
const { authLogin, userRegistration } = require('../controller/AuthController')

router.post('/login', authLogin)
router.post('/SignUp', userRegistration)

module.exports = router