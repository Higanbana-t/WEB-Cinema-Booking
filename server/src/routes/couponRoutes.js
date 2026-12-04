import { Router } from 'express';
import { validateCoupon } from '../controllers/couponPublicController.js';
import {
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from '../controllers/couponAdminController.js';
import { verifyToken, requireAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/validate', verifyToken, validateCoupon);

router.get('/', verifyToken, requireAdmin, getCoupons);
router.post('/', verifyToken, requireAdmin, createCoupon);
router.put('/:id', verifyToken, requireAdmin, updateCoupon);
router.delete('/:id', verifyToken, requireAdmin, deleteCoupon);

export default router;
