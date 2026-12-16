
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function AddTask({ addTask, tasks, updateTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Low");
    const [dueDate, setDueDate] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();

    // Load existing task when editing
    useEffect(() => {
        if (id && tasks) {

            const task = tasks.find(
                (t) => String(t.taskId) === String(id)
            );

            if (task) {
                setTitle(task.title || "");
                setDescription(task.description || "");
                setStatus(task.status || "Pending");
                setPriority(task.priority || "Low");

                setDueDate(
                    task.dueDate
                        ? new Date(task.dueDate)
                            .toISOString()
                            .split("T")[0]
                        : ""
                );
            }
        }
    }, [id, tasks]);

    // Add or update task
    const handleSubmit = async (event) => {
        event.preventDefault();

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            status,
            priority,
            dueDate: dueDate || null
        };

        try {

            if (id) {
                // Update existing task
                await updateTask(id, taskData);

                alert("Task updated successfully!");

            } else {
                // Create new task
                const newTask = {
                    ...taskData,
                    taskId: Date.now()
                };

                await addTask(newTask);

                alert("Task added successfully!");
            }

            navigate("/");

        } catch (error) {
            console.error("Task operation failed:", error);
            alert("Unable to save task. Please try again.");
        }
    };

    return (
        <div className="add-task-container">

            <h1>Task Manager App</h1>

            <h2>{id ? "Update Task" : "Add Task"}</h2>

            <form
                className="basic-form"
                onSubmit={handleSubmit}
            >

                <label>Task Title</label>

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br />

                <label>Task Description</label>

                <input
                    type="text"
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br />

                <label>Task Status</label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <br />

                <label>Task Priority</label>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br />

                <label>Task Due Date</label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <br />

                <button type="submit">
                    {id ? "Update Task" : "Add Task"}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default AddTask;
