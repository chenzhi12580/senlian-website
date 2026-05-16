import { apiRequest } from './apiClient';
import { mockSubmitResult } from '../config/mockData';
import type { ConsultFormData, ApiResponse } from '../types';

// TODO: 接入真实CRM时替换 mockResponse
export async function submitConsultation(formData: ConsultFormData): Promise<ApiResponse<typeof mockSubmitResult>> {
  console.log('[ConsultService] Form submitted:', formData);
  return apiRequest({
    url: '/contact/consult',
    method: 'POST',
    data: formData,
    mockResponse: {
      success: true,
      data: mockSubmitResult,
    },
  });
}
