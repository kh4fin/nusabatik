import mongoose from 'mongoose';
import dns from 'dns';

// Memaksa Node.js menggunakan DNS Google jika DNS lokal bermasalah
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async (): Promise<void> => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            throw new Error('MONGODB_URI is not defined in .env file');
        }

        const conn = await mongoose.connect(uri, {
            family: 4 // Memaksa penggunaan IPv4
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error: any) {
        console.error(`Error: ${error.message}`);
        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n--- TIPS SOLUSI ---');
            console.log('1. Pastikan IP Anda sudah di-whitelist di MongoDB Atlas (Network Access).');
            console.log('2. Ganti DNS Windows Anda ke Google DNS (8.8.8.8).');
            console.log('3. Coba ganti koneksi internet (misal: Hotspot HP).');
        }
        process.exit(1);
    }
};

export default connectDB;
