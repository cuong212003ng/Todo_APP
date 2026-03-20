import Task from '../model/Task.js'

export const getTask = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 })

        res.status(200).json({
            message: 'Tasks fetched successfully',
            data: tasks
        })
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks', error: error.message })
    }
}

export const createTask = async (req, res) => {
    try {
        const { title } = req.body
        
        const task = new Task({ title })

        const newTask = await task.save()

        res.status(201).json({
            message: 'Task created successfully',
            data: newTask
        })
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error: error.message })
    }
}

export const updateTask = async (req, res) => {

    try {
        
        const { title, status, completedAt } = req.body

        const updatedTask = await Task.findByIdAndUpdate(req.params.id, { title, status, completedAt }, { new: true })

        if (!updatedTask) {

            res.status(404).json({ message: 'Task not found' })
            return
        }

        res.status(200).json({
            message: 'Task updated successfully',
            data: updatedTask
        })

    } catch (error) {

        res.status(500).json({ message: 'Error updating task', error: error.message })
    }
}

export const deletetask = async (req, res) => {
    try {
        
        const deletedTask = await Task.findByIdAndDelete(req.params.id)

        if(!deletedTask) {
            res.status(404).json({ message: 'Task not found' })
            return
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            data: deletedTask
        })
    } catch (error) {
        
        res.status(500).json({ message: 'Error deleting task', error: error.message })
    }
}