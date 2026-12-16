
import { useNavigate } from 'react-router-dom';

function TaskDashboard({ tasks, deleteTask }) {

    const navigate = useNavigate();

    // Navigate to Add Task page
    const showAddTask = () => {
        navigate("/addtask");
    };

    // Edit task
    const handleEdit = (taskId) => {
        navigate(`/edittask/${taskId}`);
    };

    // Delete task
    const handleDelete = async (taskId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {
            try {
                await deleteTask(taskId);
                alert("Task deleted successfully!");
            } catch (error) {
                console.error("Delete error:", error);
                alert("Unable to delete task!");
            }
        }
    };

    return (
        <div className="dashboard">

            <h1>Task Manager App</h1>
            <h2>Task Dashboard</h2>

            <div className="table-container">

                <table>

                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks && tasks.length > 0 ? (

                            tasks.map((task) => (

                                <tr key={task._id || task.taskId}>

                                    <td>{task.title}</td>

                                    <td>{task.description || "-"}</td>

                                    <td>{task.status}</td>

                                    <td>{task.priority || "-"}</td>

                                    <td>
                                        {task.dueDate
                                            ? new Date(task.dueDate).toLocaleDateString()
                                            : "-"}
                                    </td>

                                    <td>
                                        {task.createdAt
                                            ? new Date(task.createdAt).toLocaleString()
                                            : "-"}
                                    </td>

                                    <td>
                                        {task.updatedAt
                                            ? new Date(task.updatedAt).toLocaleString()
                                            : "-"}
                                    </td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                handleEdit(task.taskId)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(task.taskId)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="8">
                                    No Tasks Available
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <button onClick={showAddTask}>
                Add Task
            </button>

        </div>
    );
}

export default TaskDashboard;
