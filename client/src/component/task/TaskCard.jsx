const TaskCard = ({ task }) => {
    const [status, setStatus] = useState(task.status);
    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;
        try {
            await axios.put(`/tasks/${task._id}`, { ...task, status: newStatus });
            setStatus(newStatus);
        } catch (error) {
            console.error('Error updating task status:', error);
        }
    };

    return (
        <div className="bg-white p-4 rounded shadow mb-4">

            <h2 className="text-xl font-bold mb-2">{task.title}</h2>
            <p className="text-gray-700 mb-2">{task.description}</p>
            <p className="text-sm text-gray-500">Status: {task.status}</p>
        </div>
    );
}