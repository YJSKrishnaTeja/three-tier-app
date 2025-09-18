import axios from "axios";

// Backend API URL
const apiUrl = process.env.REACT_APP_BACKEND_URL || "http://localhost:3500";

export function getTasks() {
    return axios.get(apiUrl + "/api/tasks");  // add /api/tasks
}

export function addTask(task) {
    return axios.post(apiUrl + "/api/tasks", task);
}

export function updateTask(id, task) {
    return axios.put(`${apiUrl}/api/tasks/${id}`, task);
}

export function deleteTask(id) {
    return axios.delete(`${apiUrl}/api/tasks/${id}`);
}
