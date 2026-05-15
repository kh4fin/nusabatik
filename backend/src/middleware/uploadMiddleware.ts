import multer from 'multer';
import path from 'path';
import { Request } from 'express';

// Tentukan tempat penyimpanan
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Format: timestamp-namaasli.ext
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

// Filter tipe file
const fileFilter = (req: Request, file: Express.Multer.File, cb: any) => {
    const allowedFileTypes = /jpeg|jpg|png/;
    const extension = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedFileTypes.test(file.mimetype);

    if (extension && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Hanya diperbolehkan mengupload gambar (jpg, jpeg, png)!'));
    }
};

const upload = multer({
    storage,
    limits: { fileSize: 10000000 }, // Batas 8MB
    fileFilter
});

export default upload;
