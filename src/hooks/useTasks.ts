import { useState, useEffect, useCallback } from "react";
import type { TaskRequest, TaskResponse, TaskPatch } from "../utils/types";
import * as taskService from "../api/TaskService";

export function useTasks() {
    const [tasks, setTasks] = useState<TaskResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const tasks = await taskService.getAll();
            setTasks(tasks);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao buscar tasks";
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = useCallback(async (task: TaskRequest) => {
        setLoading(true);
        setError(null);
        try {
            const newTask = await taskService.create(task);
            setTasks((oldTasks) => [...oldTasks, newTask]);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao criar task";
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const updateTask = useCallback(async (id: number, task: TaskRequest) => {
        setLoading(true);
        setError(null);
        try {
            const updatedTask = await taskService.update(id, task);
            setTasks((oldTasks) => oldTasks.map((t) => (t.id === id ? updatedTask : t)));
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao atualizar task";
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const updateTaskPartial = useCallback(async (id: number, task: TaskPatch) => {
        setLoading(true);
        setError(null);
        try {
            const updatedTask = await taskService.updatePartial(id, task);
            setTasks((oldTasks) => oldTasks.map((t) => (t.id === id ? updatedTask : t)));
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao atualizar task";
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteTask = useCallback(async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.remove(id);
            setTasks((oldTasks) => oldTasks.filter((t) => t.id !== id));
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao deletar task";
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return { tasks, loading, error, createTask, fetchTasks, updateTask, updateTaskPartial, deleteTask };
}