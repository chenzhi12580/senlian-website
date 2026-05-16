import { apiRequest } from './apiClient';
import { caseItems } from '../config/services';
import type { CaseItem, ApiResponse } from '../types';

// TODO: 接入CMS/后台管理系统时替换 mockResponse
export async function getCases(): Promise<ApiResponse<CaseItem[]>> {
  return apiRequest({
    url: '/cases',
    mockResponse: {
      success: true,
      data: caseItems,
    },
  });
}
