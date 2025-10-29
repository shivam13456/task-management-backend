const mongoDB = require('mongoose')

const userSchema = new mongoDB.Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})

module.exports = mongoDB.model('User', userSchema)