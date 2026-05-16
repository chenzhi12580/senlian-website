import { apiRequest } from './apiClient';
import { serviceModules } from '../config/services';
import type { ServiceModule, ApiResponse } from '../types';

// TODO: 接入课程系统/报名系统时替换 mockResponse
export async function getCourses(): Promise<ApiResponse<ServiceModule[]>> {
  return apiRequest({
    url: '/courses',
    mockResponse: {
      success: true,
      data: serviceModules,
    },
  });
}
