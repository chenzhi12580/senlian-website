import { apiRequest } from './apiClient';
import { mockAgentResponses } from '../config/mockData';
import type { AgentMessage, ApiResponse } from '../types';

// TODO: 接入真实智能体API时替换 mockResponse
export async function sendAgentMessage(message: string): Promise<ApiResponse<AgentMessage>> {
  const randomIndex = Math.floor(Math.random() * mockAgentResponses.length);
  const responseContent = mockAgentResponses[randomIndex];

  return apiRequest({
    url: '/agent/chat',
    method: 'POST',
    data: { message },
    mockResponse: {
      success: true,
      data: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: responseContent,
        timestamp: Date.now(),
      },
    },
  });
}
