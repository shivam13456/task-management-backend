const express = require('express')
const router = express.Router()
const {createTask, readTask, deleteTask, deleteAllTask, updateTask} = require('../controller/UserController')
const verifyToken = require('../middleware/verifyToken')

router.post('/create', verifyToken, createTask)
router.get('/ReadTask', readTask)
router.post('/DeleteTask', verifyToken, deleteTask)
router.delete('/DeleteAllTask', verifyToken, deleteAllTask)
router.post('/UpdateTask', verifyToken, updateTask)

module.exports = router