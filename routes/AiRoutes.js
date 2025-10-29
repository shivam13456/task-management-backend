const express = require('express')
const router = express.Router()
const {generateDescription} = require('../controller/AiController')

router.post('/GenerateDescription', generateDescription)

module.exports = router