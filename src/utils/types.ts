export type Status = "PENDENTE" | "EM_PROGRESSO" | "CONCLUIDA";

export interface TaskRequest {
    description: string;
    status: Status;
    dateLimit: string;
}

export interface TaskResponse {
    id: number;
    description: string;
    status: Status;
    dateLimit: string;
}

export interface TaskPatch{
    description?: string;
    status?: Status;
    dateLimit?: string;
}