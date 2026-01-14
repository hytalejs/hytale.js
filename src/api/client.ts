export interface ApiResponse<T> {
  data: T;
}

export interface ApiRequestOptions {
  query?: Record<string, string>;
}

export class ApiClient {
  private baseURL: string;

  constructor(baseURL = 'https://hytale.com/api') {
    this.baseURL = baseURL;
  }

  async get<T>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${path.startsWith('/') ? path : `/${path}`}`;
    const queryString = new URLSearchParams(options?.query).toString();
    const response = await fetch(`${url}?${queryString}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return { data };
  }
}
