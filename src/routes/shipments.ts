import { Router } from 'express';
import { createShipment, getShipments } from '../controllers/shipmentController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

router.get('/', getShipments);
router.post('/', createShipment);

export default router;
