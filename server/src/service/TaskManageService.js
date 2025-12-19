class TaskManageService {

    constructor(taskModel, userId) {
        this.taskModel = taskModel;
        this.userId = userId;
    }
    async createTask(taskData) {
        taskData.userId = this.userId;
        const task = new this.taskModel(taskData);
        return await task.save();
    }
    async getTasks() {
        return await this.taskModel.find({ userId: this.userId });
    }
    async getTaskById(taskId) {
        return await this.taskModel.findOne({ _id: taskId, userId: this.userId });
    }
    async updateTask(taskId, updateData) {
        return await this.taskModel.findOneAndUpdate(
            { _id: taskId, userId: this.userId },
            updateData,
            { new: true }
        );
    }
    async deleteTask(taskId) {
        return await this.taskModel.findOneAndDelete({ _id: taskId, userId: this.userId });
    }
}

module.exports = TaskManageService;