import { Router } from 'express';
import { getRevenueStats } from '../controllers/statsController.js';
import { verifyToken, requireAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// TODO (TV5): Aggregation Pipeline $group theo phim và theo ngày
router.get('/revenue', verifyToken, requireAdmin, getRevenueStats);

export default router;
