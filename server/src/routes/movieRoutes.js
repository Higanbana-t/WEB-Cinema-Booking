import { Router } from 'express';
import { getMovies } from '../controllers/moviePublicController.js';
import { getMovieDetail } from '../controllers/showtimePublicController.js';
import {
  createMovie,
  updateMovie,
  deleteMovie,
} from '../controllers/movieAdminController.js';
import { verifyToken, requireAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', getMovies);
router.get('/:id', getMovieDetail);
router.post('/', verifyToken, requireAdmin, createMovie);
router.put('/:id', verifyToken, requireAdmin, updateMovie);
router.delete('/:id', verifyToken, requireAdmin, deleteMovie);

export default router;
