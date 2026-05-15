import { Schema, model, Document } from 'mongoose';

export interface ISetting extends Document {
    storeName: string;
    description: string;
    address: string;
    whatsapp: string;
    bannerText: string;
    bannerImage: string;
    logo: string;
    updatedAt: Date;
}

const settingSchema = new Schema<ISetting>({
    storeName: {
        type: String,
        default: 'NusaBatik'
    },
    description: {
        type: String,
        default: 'Toko Batik Terlengkap dan Berkualitas'
    },
    address: {
        type: String,
        default: 'Indonesia'
    },
    whatsapp: {
        type: String,
        default: '628123456789'
    },
    bannerText: {
        type: String,
        default: 'Koleksi Batik Eksklusif untuk Penampilan Elegan'
    },
    bannerImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop'
    },
    logo: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const Setting = model<ISetting>('Setting', settingSchema);

export default Setting;
