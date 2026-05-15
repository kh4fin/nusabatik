import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import connectDB from './config/db';
import batikRouter from './routers/batikRouter';
import uploadRouter from './routers/uploadRouter';
import authRouter from './routers/authRouter';
import settingRouter from './routers/settingRouter';

// Initialize Express
const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/batiks', batikRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/auth', authRouter);
app.use('/api/settings', settingRouter);

// Basic Route
app.get('/', (req: Request, res: Response) => {
    res.send('NusaBatik API is running with TypeScript...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (TypeScript Mode)`);
});
