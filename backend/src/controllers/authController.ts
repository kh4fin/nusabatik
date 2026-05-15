import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

const generateToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET as string, {
        expiresIn: process.env.JWT_EXPIRE
    });
};

// @desc    Register user (Admin)
// @route   POST /api/auth/register
export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User sudah terdaftar' });
        }

        const user = await User.create({ name, email, password });

        res.status(201).json({
            success: true,
            token: generateToken(user._id as string),
            data: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Cek user & password (menggunakan .select('+password') karena defaultnya disembunyikan)
        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ success: false, message: 'Email atau password salah' });
        }

        res.status(200).json({
            success: true,
            token: generateToken(user._id as string),
            data: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};
