import api from "./axios";
import type { Task } from "../types/task";


export const getTasks = () =>
  api.get<{ tasks: Task[] }>("/api/tasks");

export const createTask = (title: string) =>
  api.post("/api/tasks", { title });

export const updateTaskStatus = (id: string, status: string) =>
  api.put(`/api/tasks/${id}/status`, { status });

export const deleteTask = (id: string) =>
  api.delete(`/api/tasks/${id}`);
