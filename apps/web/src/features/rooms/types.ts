export type RoomPaymentStatus = 'PAID' | 'OVERDUE' | 'AVAILABLE' | 'MAINTENANCE';

export interface Room {
  id: string;
  number: number;
  name: string;
  type: string;
  monthlyRent: number;
  status: RoomPaymentStatus;
  tenant?: {
    id: string;
    fullName: string;
    documentId: string;
    phone: string;
    email: string;
    startDate: string;
  };
  contractId?: string;
  chargeId?: string;
  balanceDue: number;
  dueDate?: string;
  lastPaymentDate?: string;
}
