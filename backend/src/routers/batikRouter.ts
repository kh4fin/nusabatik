import { Router } from 'express';
import { getBatiks, createBatik, getBatikById, updateBatik, deleteBatik } from '../controllers/batikController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.route('/')
    .get(getBatiks)
    .post(protect, createBatik);

router.route('/:id')
    .get(getBatikById)
    .put(protect, updateBatik)
    .delete(protect, deleteBatik);

export default router;
