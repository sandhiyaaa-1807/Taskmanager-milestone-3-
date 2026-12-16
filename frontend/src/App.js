
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskDashboard from './components/taskdashboard';
import AddTask from './components/addtask';
import { useState, useEffect } from 'react';

import {
    checkStatus,
    addTaskToDB,
    fetchAllTasks,
    deleteTaskFromDB,
    updateTaskInDB
} from './service/apiService';

function App() {

    const [tasks, setTasks] = useState([]);

    // Load all tasks
    const doLoadTasks = async () => {
        try {
            const response = await fetchAllTasks();
            setTasks(response.data);
        } catch (error) {
            console.error("Error loading tasks:", error);
            throw error;
        }
    };

    // Check backend server
    const doCheckServerStatus = async () => {
        try {
            const response = await checkStatus();
            console.log("Server Status:", response.data);
        } catch (error) {
            console.error("Server connection error:", error);
        }
    };

    useEffect(() => {
        doCheckServerStatus();
        doLoadTasks().catch(error => console.error(error));
    }, []);

    // Add task
    const addTask = async (newTask) => {
        try {
            const response = await addTaskToDB(newTask);
            await doLoadTasks();
            return response.data;
        } catch (error) {
            console.error("Error adding task:", error);
            throw error;
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            await deleteTaskFromDB(id);
            await doLoadTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
            alert("Unable to delete task!");
            throw error;
        }
    };

    // Update task
    const updateTask = async (id, updatedTask) => {
        try {
            const response = await updateTaskInDB(id, updatedTask);
            await doLoadTasks();
            return response.data;
        } catch (error) {
            console.error("Error updating task:", error);
            alert("Unable to update task!");
            throw error;
        }
    };

    return (
        <div className="App">

            <BrowserRouter>
                <Routes>

                    <Route
                        path="/"
                        element={
                            <TaskDashboard
                                tasks={tasks}
                                deleteTask={deleteTask}
                            />
                        }
                    />

                    <Route
                        path="/addtask"
                        element={
                            <AddTask
                                addTask={addTask}
                                tasks={tasks}
                            />
                        }
                    />

                    <Route
                        path="/edittask/:id"
                        element={
                            <AddTask
                                tasks={tasks}
                                updateTask={updateTask}
                            />
                        }
                    />

                </Routes>
            </BrowserRouter>

        </div>
    );
}

export default App;
