const taskSchema = require('../models/Task')

const createTask = async (req, res) => {
    try {
        const task = new taskSchema(req.body)
        let saved = await task.save()

        return res.status(201).json({success: true, data: saved})
    }
    catch(error) {
        console.log('Error while creating task:', error)
        return res.status(500).json({success: false, message: 'Error while creating task'})
    }
}

const readTask = async (req, res) => {
    try {
        const tasks = await taskSchema.find()
        return res.status(200).json({success: true, message: 'Data fetched successfully', data: tasks})
    }
    catch(error) {
        console.log("Error while getting task detail:", error)
        return res.status(500).json({success: false, message: `Error while getting task detail: ${error.message}`})
    }
}

const deleteTask = async (req, res) => {
    try {
        const {id} = req.body
        if(!id) {
            return res.status(400).json({success: false, message: 'Id required'})
        }
        const deletedId = await taskSchema.findByIdAndDelete(id)

        if(!deletedId) {
            return res.status(404).json({success: false, message: 'Something went wrong while deleting data'})
        }
        return res.status(200).json({success: true, message: 'Task deleted successfully'})
    }
    catch(error) {
        console.log('Error while deleting task:', error)
        return res.status(500).json({success: false, message: 'Error while deleting task'})
    }
}

const deleteAllTask = async (req, res) => {
    try {
        const deletedId = await taskSchema.deleteMany()

        if(!deletedId) {
            return res.status(404).json({success: false, message: 'Something went wrong while deleting data'})
        }
        return res.status(200).json({success: true, message: 'Task deleted successfully'})
    }
    catch(error) {
        console.log('Error while deleting task:', error)
        return res.status(500).json({success: false, message: 'Error while deleting task'})
    }
}

const updateTask = async (req, res) => {
    try {
        const {id, title, description, status, dueDate} = req.body
        if(!id) {
            return res.status(400).json({success: false, message: 'Id required'})
        }
        let updatedTask = await taskSchema.findByIdAndUpdate(id, 
            {title, description, status, dueDate},
            {new: true}
        )
        
        if(!updatedTask) {
            return res.status(404).json({success: false, message: 'Something went wrong', data: updatedTask})
        }
        return res.status(200).json({success: true, message: 'Task updated successfully', data: updatedTask})
    }
    catch(error) {
        console.log("Error while updating task:", error)
        return res.status(500).json({success: false, message: 'Error while updating task'})
    }
}



module.exports = {
    createTask,
    readTask,
    deleteTask,
    deleteAllTask,
    updateTask
}