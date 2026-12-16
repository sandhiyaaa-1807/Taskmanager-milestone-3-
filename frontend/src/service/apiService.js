import axios from "axios"

const API_URL = "http://localhost:5001/"

export const checkStatus = async()=>{
    const result = await axios.get(API_URL);
    return result;
}

export const addTaskToDB = (newTask) => {
    return axios.post(API_URL+"tasks", newTask);
}

export const fetchAllTasks = () => {
    return axios.get(API_URL+"tasks");
}
export const updateTaskInDB = (id, updatedTask) => {
    return axios.put(API_URL + "tasks/" + id, updatedTask);
};

export const deleteTaskFromDB = (id) => {
    return axios.delete(API_URL + "tasks/" + id);
};