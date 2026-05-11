export const API_BASE_URL = process.env.EXPO_PUBLIC_DIRECTUS_URL ?? '';

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export async function httpRequest<T>(path: string, method: HttpMethod = 'GET'): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('Directus URL is not configured. Set EXPO_PUBLIC_DIRECTUS_URL.');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
