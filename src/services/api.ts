const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o JSON Server está em execução.');
  }

  if (!response.ok) {
    const mensagem =
      response.status === 404
        ? 'Registro não encontrado.'
        : `Erro na requisição (HTTP ${response.status}).`;
    throw new HttpError(response.status, mensagem);
  }

  if (response.status === 204) return undefined as T;
  const texto = await response.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}
