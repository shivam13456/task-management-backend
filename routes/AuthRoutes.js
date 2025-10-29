const express = require('express')
const router = express.Router()
const { authLogin } = require('../controller/AuthController')

router.post('/login', authLogin)

module.exports = router