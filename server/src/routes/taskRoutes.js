const TaskManageService = require("../service/TaskManageService");
const Task = require("../model/task");
const joi = require("joi");

module.exports = (app, options) => {
    app.get("/tasks", { preHandler: [app.verifyToken] }, async (req, res) => {
        const taskService = new TaskManageService(Task, req.user._id);
        const tasks = await taskService.getTasks();
        return res.send(tasks);
    });

    app.post("/tasks", { preHandler: [app.verifyToken] }, async (req, res) => {
        // validate and create a new task
        const schema = joi.object({
            title: joi.string().min(3).max(100).required(),
            description: joi.string().max(500).optional(),
            status: joi.string().valid("in-progress", "completed").optional()
        }).validateAsync(req.body);

        if (schema.error) {
            return res.status(400).send({ error: schema.error.details[0].message });
        }

        console.log("Creating task for user:", req.user._id);

        const taskService = new TaskManageService(Task, req.user._id);
        const { body } = req;
        try {
            const newTask = await taskService.createTask(body);
            res.status(201).send(newTask);
        } catch (error) {
            res.status(400).send({ error: error.message });
        }
    });

    app.put("/tasks/:id", { preHandler: [app.verifyToken] }, async (req, res) => {
        const taskService = new TaskManageService(Task, req.user._id);
        const { id } = req.params;
        const updateData = req.body;
        try {
            const updatedTask = await taskService.updateTask(id, updateData);
            if (updatedTask) {
                res.send(updatedTask);
            } else {
                res.status(404).send({ error: "Task not found" });
            }
        } catch (error) {
            res.status(400).send({ error: error.message });
        }
    });

    app.delete("/tasks/:id", { preHandler: [app.verifyToken] }, async (req, res) => {
        const taskService = new TaskManageService(Task, req.user._id);
        const { id } = req.params;
        try {
            const deletedTask = await taskService.deleteTask(id);
            if (deletedTask) {
                res.send({ message: "Task deleted successfully" });
            } else {
                res.status(404).send({ error: "Task not found" });
            }
        } catch (error) {
            res.status(400).send({ error: error.message });
        }
    });

}
