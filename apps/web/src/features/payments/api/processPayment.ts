import { axiosInstance } from '../../../lib/axios';
import { CreatePaymentDTO } from '@residencia-pay/types';

export const processPaymentApi = async (payload: CreatePaymentDTO) => {
  const response = await axiosInstance.post('/payments', payload);
  return response.data;
};
