import { useState, useEffect, useCallback } from "react";
import type { TaskRequest, TaskResponse, TaskPatch } from "../utils/types";
import * as taskService from "../api/taskService";

export function useTasks() {
    const [tasks, setTasks] = useState<TaskResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await taskService.getAll();
            setTasks(data);
        } catch {
            setError("Erro ao buscar tasks");
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = useCallback(async (task: TaskRequest) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.create(task);
            await fetchTasks();
        } catch {
            setError("Erro ao criar task");
        } finally {
            setLoading(false);
        }
    }, [fetchTasks]);

    const updateTask = useCallback(async (id: number, task: TaskRequest) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.update(id, task);
            await fetchTasks();
        } catch {
            setError("Erro ao atualizar task");
        } finally {
            setLoading(false);
        }
    }, [fetchTasks]);

    const updateTaskParcial = useCallback(async (id: number, task: TaskPatch) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.updateParcial(id, task);
            await fetchTasks();
        } catch {
            setError("Erro ao atualizar task");
        } finally {
            setLoading(false);
        }
    }, [fetchTasks]);

    const deleteTask = useCallback(async (id: number) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.remove(id);
            await fetchTasks();
        } catch {
            setError("Erro ao deletar task");
        } finally {
            setLoading(false);
        }
    }, [fetchTasks]);



    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

     return { tasks, loading, error, createTask, fetchTasks, updateTask, updateTaskParcial, deleteTask };
}


