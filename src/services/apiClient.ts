import * as mockData from '../config/mockData';

type ApiMode = 'mock' | 'live';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const API_MODE: ApiMode = (import.meta.env.VITE_API_MODE as ApiMode) || 'mock';

interface RequestConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: unknown;
  mockResponse?: unknown;
}

export async function apiRequest<T>(config: RequestConfig): Promise<T> {
  if (API_MODE === 'mock') {
    // Mock 模式：返回模拟数据
    await new Promise((resolve) => setTimeout(resolve, 500));
    return config.mockResponse as T;
  }

  // Live 模式：请求真实接口
  try {
    const response = await fetch(`${API_BASE_URL}${config.url}`, {
      method: config.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: config.data ? JSON.stringify(config.data) : undefined,
    });
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

export { API_MODE, mockData };
