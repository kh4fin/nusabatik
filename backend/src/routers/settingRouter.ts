import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.route('/')
    .get(getSettings)
    .put(protect, updateSettings);

export default router;
