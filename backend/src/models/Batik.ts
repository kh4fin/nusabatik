import { Schema, model, Document } from 'mongoose';

export interface IBatik extends Document {
    name: string;
    motif: string;
    origin: string;
    price: number;
    stock: number;
    description: string;
    image: string;
    category: string;
    createdAt: Date;
    updatedAt: Date;
}

const batikSchema = new Schema<IBatik>({
    name: {
        type: String,
        required: [true, 'Nama batik harus diisi'],
        trim: true
    },
    motif: {
        type: String,
        required: [true, 'Motif batik harus diisi']
    },
    origin: {
        type: String,
        required: [true, 'Asal daerah batik harus diisi']
    },
    price: {
        type: Number,
        required: [true, 'Harga harus diisi'],
        default: 0
    },
    stock: {
        type: Number,
        required: [true, 'Stok harus diisi'],
        default: 0
    },
    description: {
        type: String,
        required: [true, 'Deskripsi harus diisi']
    },
    image: {
        type: String,
        default: 'placeholder.jpg'
    },
    category: {
        type: String,
        enum: ['Kain', 'Kemeja', 'Gaun', 'Aksesori', 'Blouse', 'Tunik', 'Outer'],
        default: 'Kain'
    }
}, {
    timestamps: true // Otomatis menambahkan createdAt dan updatedAt
});

const Batik = model<IBatik>('Batik', batikSchema);

export default Batik;
