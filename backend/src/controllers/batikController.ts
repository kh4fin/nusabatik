import { Request, Response } from 'express';
import Batik from '../models/Batik';

// @desc    Get all batiks
// @route   GET /api/batiks
export const getBatiks = async (req: Request, res: Response) => {
    try {
        const batiks = await Batik.find();
        res.status(200).json({
            success: true,
            count: batiks.length,
            data: batiks
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create new batik
// @route   POST /api/batiks
export const createBatik = async (req: Request, res: Response) => {
    try {
        const batik = await Batik.create(req.body);
        res.status(201).json({
            success: true,
            data: batik
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update batik
// @route   PUT /api/batiks/:id
export const updateBatik = async (req: Request, res: Response) => {
    try {
        const batik = await Batik.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!batik) {
            return res.status(404).json({ success: false, message: 'Batik tidak ditemukan' });
        }
        res.status(200).json({ success: true, data: batik });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Delete batik
// @route   DELETE /api/batiks/:id
export const deleteBatik = async (req: Request, res: Response) => {
    try {
        const batik = await Batik.findByIdAndDelete(req.params.id);
        if (!batik) {
            return res.status(404).json({ success: false, message: 'Batik tidak ditemukan' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get single batik
// @route   GET /api/batiks/:id
export const getBatikById = async (req: Request, res: Response) => {
    try {
        const batik = await Batik.findById(req.params.id);
        if (!batik) {
            return res.status(404).json({ success: false, message: 'Batik tidak ditemukan' });
        }
        res.status(200).json({ success: true, data: batik });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};
