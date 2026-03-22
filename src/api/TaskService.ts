import type { TaskResponse, TaskRequest, TaskPatch, Status } from "../utils/types";

const BASE_URL = import.meta.env.VITE_API_URL;

export async function getAll(): Promise<TaskResponse[]> {
    const response = await fetch(`${BASE_URL}/tasks`);
    return response.json();
}

export async function getById(id: number): Promise<TaskResponse> {
    const response = await fetch(`${BASE_URL}/tasks/${id}`);
    return response.json();
}

export async function getByStatus(status: Status): Promise<TaskResponse[]> {
    const response = await fetch(`${BASE_URL}/tasks/status?status=${status}`);
    return response.json();
}

export async function getByDateLimit(dateLimit: string): Promise<TaskResponse[]> {
    const response = await fetch(`${BASE_URL}/tasks/date?dateLimit=${dateLimit}`);
    return response.json();
}

export async function create(task: TaskRequest): Promise<TaskResponse> {
    const response = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });
    return response.json();
}

export async function update(id: number, task: TaskRequest): Promise<TaskResponse> {
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });
    return response.json();
}

export async function updateParcial(id: number, task: TaskPatch): Promise<TaskResponse> {
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });
    return response.json();
}

export async function remove(id: number): Promise<void> {
    await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "DELETE",
    });
}



