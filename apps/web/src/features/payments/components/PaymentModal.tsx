import React, { useState, useEffect } from 'react';
import { CreatePaymentDTO, PaymentMethod } from '@residencia-pay/types';
import { useProcessPayment } from '../hooks/useProcessPayment';
import { CheckCircle2, AlertCircle, Loader2, X, DollarSign, CreditCard, User } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractId: string;
  defaultChargeId?: string;
  maxPendingAmount?: number;
  roomName?: string;
  tenantName?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  contractId,
  defaultChargeId = 'charge-demo-001',
  maxPendingAmount = 120,
  roomName,
  tenantName,
}) => {
  const [totalAmount, setTotalAmount] = useState<number>(maxPendingAmount);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TRANSFER');
  const [referenceNumber, setReferenceNumber] = useState<string>('');
  const [receiptUrl, setReceiptUrl] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setTotalAmount(maxPendingAmount > 0 ? maxPendingAmount : 120);
      setReferenceNumber('');
    }
  }, [isOpen, maxPendingAmount]);

  const { mutate: processPayment, isPending, isSuccess, isError, error, reset } = useProcessPayment();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: CreatePaymentDTO = {
      contractId,
      totalAmount: Number(totalAmount),
      paymentMethod,
      referenceNumber: referenceNumber.trim() || `REF-${Date.now().toString().slice(-6)}`,
      receiptUrl: receiptUrl || undefined,
      allocations: [
        {
          chargeId: defaultChargeId,
          amountApplied: Number(totalAmount),
        },
      ],
    };

    processPayment(payload);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="text-lg font-semibold text-slate-800 leading-none">Registrar Pago</h3>
              {roomName && (
                <span className="text-xs text-slate-500 font-medium">{roomName}</span>
              )}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-slate-800">¡Pago Procesado Exitosamente!</h4>
            <p className="text-sm text-slate-600">
              La transacción transaccional se ha registrado y el saldo pendiente de la habitación ha sido actualizado.
            </p>
            <button
              onClick={handleClose}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
            >
              Cerrar y Actualizar
            </button>
          </div>
        ) : (
          /* Payment Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {tenantName && (
              <div className="flex items-center space-x-2 bg-indigo-50/70 text-indigo-900 px-3.5 py-2.5 rounded-xl text-xs font-medium border border-indigo-100">
                <User className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                <span>Inquilino: <strong className="font-bold">{tenantName}</strong></span>
              </div>
            )}

            {isError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-700 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{(error as any)?.response?.data?.error || (error as Error).message || 'Error al procesar el pago'}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Monto del Abono ($)
              </label>
              <div className="relative">
                <DollarSign className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  step="0.01"
                  required
                  min="0.01"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(parseFloat(e.target.value))}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 font-medium"
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {maxPendingAmount > 0
                  ? `Saldo pendiente del cargo: $${maxPendingAmount.toFixed(2)}`
                  : 'Sin deuda pendiente / Adelanto de mensualidad'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Método de Pago
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 font-medium"
              >
                <option value="TRANSFER">Transferencia Bancaria</option>
                <option value="MOBILE_PAYMENT">Pago Móvil</option>
                <option value="ZELL">Zelle</option>
                <option value="CASH">Efectivo</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Número de Referencia
              </label>
              <input
                type="text"
                required
                placeholder="Ej. REF-839201"
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                URL del Comprobante (Opcional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={receiptUrl}
                onChange={(e) => setReceiptUrl(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
              />
            </div>

            <div className="pt-2 flex items-center space-x-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={isPending}
                className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 shadow-sm"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Procesando...</span>
                  </>
                ) : (
                  <span>Confirmar Pago</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
