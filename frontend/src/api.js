import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/todo",
});

export const getTodos = () => API.get("/get");
export const createTodo = (data) => API.post("/create", data);
export const updateTodo = (id, data) => API.put(`/update/${id}`, data);
export const deleteTodo = (id) => API.delete(`/delete/${id}`);
