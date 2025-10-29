const mongoDB = require('mongoose')

const taskSchema = new mongoDB.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['todo', 'inprogress', 'completed'],
        default: 'todo'
    },
    dueDate: {
        type: Date,
        default: null
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date,
        default: Date.now 
    }
})

taskSchema.pre('save', function(next) {
    this.updatedAt = Date.now()
    next()
})

module.exports = mongoDB.model('Task', taskSchema)