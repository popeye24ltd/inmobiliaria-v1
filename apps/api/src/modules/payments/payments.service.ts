import { db } from '../../config/firebase.js';
import { CreatePaymentDTO, Charge } from '@residencia-pay/types';

export class PaymentsService {
  static async processPayment(data: CreatePaymentDTO): Promise<string> {
    return await db.runTransaction(async (transaction) => {
      // 1. Validar la existencia de los cargos y verificar saldos
      const chargeRefs = data.allocations.map((a) => db.collection('charges').doc(a.chargeId));
      const chargeSnapshots = await Promise.all(chargeRefs.map((ref) => transaction.get(ref)));

      let calculatedTotal = 0;

      for (let i = 0; i < chargeSnapshots.length; i++) {
        const snap = chargeSnapshots[i];
        if (!snap.exists) {
          throw new Error(`El cargo con ID ${data.allocations[i].chargeId} no existe.`);
        }

        const chargeData = snap.data() as Charge;
        const allocation = data.allocations[i];

        if (allocation.amountApplied > chargeData.balanceDue) {
          throw new Error(`El monto aplicado (${allocation.amountApplied}) supera el saldo pendiente (${chargeData.balanceDue}) del cargo.`);
        }

        calculatedTotal += allocation.amountApplied;
      }

      if (Math.abs(calculatedTotal - data.totalAmount) > 0.01) {
        throw new Error('La suma de las asignaciones no coincide con el monto total del pago.');
      }

      // 2. Registrar el documento de Pago
      const paymentRef = db.collection('payments').doc();
      const paymentId = paymentRef.id;

      transaction.set(paymentRef, {
        id: paymentId,
        contractId: data.contractId,
        paymentDate: new Date().toISOString(),
        totalAmount: data.totalAmount,
        paymentMethod: data.paymentMethod,
        referenceNumber: data.referenceNumber,
        receiptUrl: data.receiptUrl || null,
        allocations: data.allocations,
        createdAt: new Date().toISOString(),
      });

      // 3. Actualizar los cargos abonados dentro de la transacción
      for (let i = 0; i < chargeSnapshots.length; i++) {
        const snap = chargeSnapshots[i];
        const chargeRef = snap.ref;
        const chargeData = snap.data() as Charge;
        const allocation = data.allocations[i];

        const newAmountPaid = chargeData.amountPaid + allocation.amountApplied;
        const newBalanceDue = chargeData.amount - newAmountPaid;
        const newStatus = newBalanceDue <= 0 ? 'PAID' : 'PARTIAL';

        transaction.update(chargeRef, {
          amountPaid: newAmountPaid,
          balanceDue: newBalanceDue,
          status: newStatus,
        });
      }

      return paymentId;
    });
  }
}
