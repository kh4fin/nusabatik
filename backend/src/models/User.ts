import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
    comparePassword: (password: string) => Promise<boolean>;
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: [true, 'Nama harus diisi']
    },
    email: {
        type: String,
        required: [true, 'Email harus diisi'],
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email tidak valid']
    },
    password: {
        type: String,
        required: [true, 'Password harus diisi'],
        minlength: 6,
        select: false // Agar password tidak ikut terambil saat query biasa
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'admin'
    }
}, {
    timestamps: true
});

// Enkripsi password sebelum disimpan
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method untuk verifikasi password
userSchema.methods.comparePassword = async function(enteredPassword: string) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = model<IUser>('User', userSchema);

export default User;
