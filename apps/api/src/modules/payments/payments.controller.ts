import { Request, Response } from 'express';
import { PaymentsService } from './payments.service.js';

export class PaymentsController {
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const paymentId = await PaymentsService.processPayment(req.body);
      res.status(201).json({
        success: true,
        message: 'Pago procesado exitosamente',
        data: { paymentId },
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message || 'Error al procesar el pago',
      });
    }
  }
}
