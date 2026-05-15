import { Router, Request, Response } from 'express';
import upload from '../middleware/uploadMiddleware';

const router = Router();

// @desc    Upload an image
// @route   POST /api/upload
router.post('/', upload.single('image'), (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Silakan pilih gambar untuk diupload' });
    }

    res.status(200).json({
        success: true,
        message: 'Gambar berhasil diupload',
        imageUrl: `/${req.file.path.replace(/\\/g, '/')}` // Format path agar konsisten
    });
});

export default router;
