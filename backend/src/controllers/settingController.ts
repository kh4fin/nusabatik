import { Request, Response } from 'express';
import Setting from '../models/Setting';

// @desc    Get store settings
// @route   GET /api/settings
export const getSettings = async (req: Request, res: Response) => {
    try {
        let setting = await Setting.findOne();
        
        // Jika belum ada setting sama sekali, buatkan satu yang default
        if (!setting) {
            setting = await Setting.create({});
        }

        res.status(200).json({
            success: true,
            data: setting
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update store settings
// @route   PUT /api/settings
export const updateSettings = async (req: Request, res: Response) => {
    try {
        let setting = await Setting.findOne();

        if (setting) {
            setting = await Setting.findByIdAndUpdate(setting._id, req.body, {
                new: true,
                runValidators: true
            });
        } else {
            setting = await Setting.create(req.body);
        }

        res.status(200).json({
            success: true,
            data: setting
        });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};
