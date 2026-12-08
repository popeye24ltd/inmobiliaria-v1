import { Router } from 'express';
import { PaymentsController } from './payments.controller.js';

const router: Router = Router();

router.post('/', PaymentsController.create);

export default router;
