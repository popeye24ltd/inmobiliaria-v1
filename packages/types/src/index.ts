export type ContractStatus = 'ACTIVE' | 'COMPLETED' | 'TERMINATED';
export type ChargeConcept = 'INITIAL_PAYMENT' | 'RENTAL_FEE' | 'SECURITY_DEPOSIT' | 'UTILITIES' | 'FINE' | 'OTHER';
export type ChargeStatus = 'PENDING' | 'PARTIAL' | 'PAID';
export type PaymentMethod = 'CASH' | 'TRANSFER' | 'MOBILE_PAYMENT' | 'ZELL';

export interface Tenant {
  id: string;
  fullName: string;
  documentId: string;
  phone: string;
  email: string;
  createdAt: string;
}

export interface Contract {
  id: string;
  tenantId: string;
  roomNumber: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  depositAmount: number;
  status: ContractStatus;
  createdAt: string;
}

export interface Charge {
  id: string;
  contractId: string;
  concept: ChargeConcept;
  description: string;
  amount: number;
  amountPaid: number;
  balanceDue: number;
  dueDate: string;
  status: ChargeStatus;
  createdAt: string;
}

export interface PaymentAllocation {
  chargeId: string;
  amountApplied: number;
}

export interface Payment {
  id: string;
  contractId: string;
  paymentDate: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  referenceNumber: string;
  receiptUrl?: string;
  allocations: PaymentAllocation[];
  createdAt: string;
}

export interface CreatePaymentDTO {
  contractId: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  referenceNumber: string;
  receiptUrl?: string;
  allocations: PaymentAllocation[];
}
