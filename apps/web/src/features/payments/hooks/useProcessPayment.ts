import { useMutation, useQueryClient } from '@tanstack/react-query';
import { processPaymentApi } from '../api/processPayment';
import { CreatePaymentDTO } from '@residencia-pay/types';

export const useProcessPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePaymentDTO) => processPaymentApi(data),
    onSuccess: () => {
      // Revalida las consultas de saldos y cargos automáticamente
      queryClient.invalidateQueries({ queryKey: ['tenants'] });
      queryClient.invalidateQueries({ queryKey: ['charges'] });
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    },
  });
};
