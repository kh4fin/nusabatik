import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageCircle, ChevronLeft, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/buyer/Navbar';

interface Batik {
    _id: string;
    name: string;
    motif: string;
    origin: string;
    price: number;
    image: string;
    category: string;
    description: string;
    stock: number;
}

const ProductDetail = () => {
    const { id } = useParams();
    const [batik, setBatik] = useState<Batik | null>(null);
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [batikRes, settingRes] = await Promise.all([
                    api.get(`/batiks/${id}`),
                    api.get('/settings')
                ]);
                setBatik(batikRes.data.data);
                setSettings(settingRes.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product details:', error);
                setLoading(false);
            }
        };
        fetchData();
        window.scrollTo(0, 0);
    }, [id]);

    const handleBuy = () => {
        if (!batik) return;
        const message = `Halo ${settings?.storeName}, saya tertarik untuk membeli produk ini:%0A%0A*${batik.name}*%0AMotif: ${batik.motif}%0AHarga: Rp ${batik.price.toLocaleString()}%0A%0AMohon info ketersediaannya.`;
        window.open(`https://wa.me/${settings?.whatsapp}?text=${message}`, '_blank');
    };

    if (loading) return <div className="p-20 text-center font-bold">Memuat Detail Produk...</div>;
    if (!batik) return <div className="p-20 text-center font-bold text-red-500">Produk tidak ditemukan.</div>;

    const imageUrl = batik.image.startsWith('http') ? batik.image : `http://localhost:5000${batik.image}`;

    return (
        <div className="bg-white min-h-screen pb-20">
            <Navbar storeName={settings?.storeName || 'NusaBatik'} logo={settings?.logo} />

            <div className="pt-32 px-6 max-w-7xl mx-auto space-y-12">
                {/* Back Link */}
                <Link to="/koleksi" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-amber-600 transition-all uppercase tracking-widest">
                    <ChevronLeft size={18} />
                    Kembali ke Koleksi
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Image Section */}
                    <div className="relative group">
                        <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl bg-slate-50 border border-slate-100">
                            <img 
                                src={imageUrl} 
                                alt={batik.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                            {batik.origin}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">{batik.category} • {batik.motif}</p>
                            <h1 className="text-5xl font-black tracking-tighter text-slate-900 leading-tight">
                                {batik.name}
                            </h1>
                            <p className="text-4xl font-black text-slate-900">
                                Rp {batik.price.toLocaleString()}
                            </p>
                        </div>

                        <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 space-y-4">
                            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Deskripsi Produk</h4>
                            <p className="text-slate-600 leading-relaxed">
                                {batik.description}
                            </p>
                            <div className="pt-4 flex items-center gap-4 text-sm font-bold text-slate-500">
                                <span className="bg-white px-4 py-2 rounded-xl border border-slate-200">Stok: {batik.stock} pcs</span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <button 
                                onClick={handleBuy}
                                className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20 group"
                            >
                                <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
                                PESAN SEKARANG VIA WHATSAPP
                            </button>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-4 pt-4">
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kualitas Terjamin</p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
                                        <Truck size={24} />
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pengiriman Cepat</p>
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
                                        <RefreshCcw size={24} />
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Garansi Retur</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
