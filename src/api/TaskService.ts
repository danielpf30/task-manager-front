import type { TaskResponse, TaskRequest, TaskPatch, Status } from "../utils/types";

const BASE_URL = import.meta.env.VITE_API_URL;
const REQUEST_TIMEOUT = 5000; // 5 segundos

if (!BASE_URL) {
    throw new Error("VITE_API_URL não está configurada. Verifique o arquivo .env");
}

async function checkStatus(response: Response): Promise<Response> {
    if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(`Erro HTTP ${response.status}: ${response.statusText} - ${errorMessage}`);
    }
    return response;
}

function createAbortSignal(timeout: number): AbortSignal {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), timeout);
    return controller.signal;
}

export async function getAll(): Promise<TaskResponse[]> {
    const response = await fetch(`${BASE_URL}/tasks`, {
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function getById(id: number): Promise<TaskResponse> {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID deve ser um número inteiro positivo");
    }
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function getByStatus(status: Status): Promise<TaskResponse[]> {
    const params = new URLSearchParams({ status });
    const response = await fetch(`${BASE_URL}/tasks/status?${params}`, {
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function getByDateLimit(dateLimit: string): Promise<TaskResponse[]> {
    if (!dateLimit) {
        throw new Error("dateLimit é obrigatório");
    }
    const params = new URLSearchParams({ dateLimit });
    const response = await fetch(`${BASE_URL}/tasks/date?${params}`, {
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function create(task: TaskRequest): Promise<TaskResponse> {
    if (!task) {
        throw new Error("Task é obrigatória");
    }
    const response = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function update(id: number, task: TaskRequest): Promise<TaskResponse> {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID deve ser um número inteiro positivo");
    }
    if (!task) {
        throw new Error("Task é obrigatória");
    }
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function updatePartial(id: number, task: TaskPatch): Promise<TaskResponse> {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID deve ser um número inteiro positivo");
    }
    if (!task || Object.keys(task).length === 0) {
        throw new Error("Task precisa ter pelo menos um campo para atualizar");
    }
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    return (await checkStatus(response)).json();
}

export async function remove(id: number): Promise<void> {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID deve ser um número inteiro positivo");
    }
    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "DELETE",
        signal: createAbortSignal(REQUEST_TIMEOUT),
    });
    await checkStatus(response);
}