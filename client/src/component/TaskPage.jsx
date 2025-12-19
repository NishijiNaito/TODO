import axios from "../utils/Axios.js";
import { useEffect, useState } from "react";

const TASK_SCHEMA = {
    title: '',
    description: '',
    status: 'in-progress'
}

const TaskPage = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState(TASK_SCHEMA);
    const [error, setError] = useState('');
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewTask({ ...newTask, [name]: value });
    };
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        axios.get('/tasks').then((response) => {
            setTasks(response.data);
        }).catch((error) => {
            console.error('Error fetching tasks:', error);
        });
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/tasks', newTask);
            setTasks([...tasks, response.data]);
            setNewTask(TASK_SCHEMA);
            setError('');
        } catch (error) {
            console.error('Error adding task:', error);
            setError('Failed to add task. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-6">TODO</h1>
            <form onSubmit={handleAddTask} className="mb-6 bg-white p-6 rounded shadow-md">
                {error && <div className="mb-4 text-red-500">{error}</div>}
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Title:</label>
                    <input
                        type="text"
                        name="title"
                        value={newTask.title}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 p-2 rounded"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Description:</label>
                    <textarea
                        name="description"
                        value={newTask.description}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 p-2 rounded"
                    ></textarea>
                </div>
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Status:</label>
                    <select
                        name="status"
                        value={newTask.status}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 p-2 rounded"
                    >
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Add Task
                </button>
            </form>
            <div>
                {tasks.map((task) => (
                    <div key={task._id} className="mb-4 bg-white p-4 rounded shadow-md">
                        <h2 className="text-xl font-bold">{task.title}</h2>
                        <p className="text-gray-700">{task.description}</p>
                        <p className="text-sm text-gray-500">Status: {task.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );

}

export default TaskPage;
