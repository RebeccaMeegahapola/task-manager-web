export interface Task {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

const BASE_URL = "/api/tasks";

async function handleResponse(res: Response): Promise<never> {
  let message: string;
  try {
    const body = await res.json();
    message = body.error ?? `HTTP ${res.status}`;
  } catch {
    const text = await res.text().catch(() => "");
    message = `HTTP ${res.status} - ${text.slice(0, 200)}`;
  }
  throw new Error(message);
}

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) await handleResponse(res);
  return res.json();
}

export async function fetchTasks(): Promise<Task[]> {
  return apiFetch<Task[]>(BASE_URL);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  return apiFetch<Task>(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export async function updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
  return apiFetch<Task>(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) await handleResponse(res);
}
