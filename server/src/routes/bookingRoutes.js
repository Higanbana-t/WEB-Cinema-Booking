import { Router } from 'express';
import {
  createBooking,
  getMyBookings,
  cancelBooking,
} from '../controllers/bookingController.js';
import { getAllBookingsAdmin } from '../controllers/bookingAdminController.js';
import { verifyToken, requireAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/admin', verifyToken, requireAdmin, getAllBookingsAdmin);
router.post('/', verifyToken, createBooking);
router.get('/my', verifyToken, getMyBookings);
router.patch('/:id/cancel', verifyToken, cancelBooking);

export default router;
