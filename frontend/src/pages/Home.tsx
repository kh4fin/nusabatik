import React, { useEffect, useState } from 'react';
import { Palmtree, ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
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
}

interface Setting {
    storeName: string;
    description: string;
    bannerText: string;
    bannerImage: string;
    logo: string;
    whatsapp: string;
    address: string;
}

const Home = () => {
    const [batiks, setBatiks] = useState<Batik[]>([]);
    const [filteredBatiks, setFilteredBatiks] = useState<Batik[]>([]);
    const [settings, setSettings] = useState<Setting | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('Semua');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [batikRes, settingRes] = await Promise.all([
                    api.get('/batiks'),
                    api.get('/settings')
                ]);
                const allBatiks = batikRes.data.data;
                setBatiks(allBatiks);
                setFilteredBatiks(allBatiks.slice(0, 8)); // Ambil 8 saja
                setSettings(settingRes.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching home data:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (activeCategory === 'Semua') {
            setFilteredBatiks(batiks.slice(0, 8));
        } else {
            const filtered = batiks.filter(b => b.category === activeCategory);
            setFilteredBatiks(filtered.slice(0, 8));
        }
    }, [activeCategory, batiks]);

    const handleBuy = (batik: Batik) => {
        const message = `Halo ${settings?.storeName}, saya tertarik untuk membeli produk ini:%0A%0A*${batik.name}*%0AMotif: ${batik.motif}%0AHarga: Rp ${batik.price.toLocaleString()}%0A%0AMohon info ketersediaannya.`;
        window.open(`https://wa.me/${settings?.whatsapp}?text=${message}`, '_blank');
    };

    if (loading) return <div className="flex items-center justify-center min-h-screen">Memuat Koleksi NusaBatik...</div>;

    return (
        <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden">
            <Navbar 
                storeName={settings?.storeName || 'NusaBatik'} 
                logo={settings?.logo}
            />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-widest">
                        <Palmtree size={14} />
                        Koleksi Eksklusif {new Date().getFullYear()}
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                        {settings?.bannerText || 'Warisan Budaya dalam Setiap Helai Kain'}
                    </h1>
                    <p className="text-slate-500 text-lg max-w-md leading-relaxed">
                        {settings?.description || 'Temukan keindahan batik autentik dengan motif tradisional yang dikemas secara modern dan elegan.'}
                    </p>
                    <Link 
                        to="/koleksi"
                        className="w-fit bg-slate-900 text-white px-8 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-slate-800 transition-all hover:gap-5 shadow-2xl shadow-slate-900/20"
                    >
                        JELAJAHI KOLEKSI
                        <ArrowRight size={20} />
                    </Link>
                </div>
                <div className="relative aspect-square rounded-[40px] bg-slate-100 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-1000 delay-200">
                    <img 
                        src={settings?.bannerImage?.startsWith('http') ? settings.bannerImage : `http://localhost:5000${settings?.bannerImage}`} 
                        alt="Hero Batik"
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Featured Collection */}
            <section className="bg-slate-50 py-24 px-6">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                        <div>
                            <h2 className="text-4xl font-black tracking-tight mb-4">Katalog Terbaru</h2>
                            <p className="text-slate-500">Pilihan batik terbaik dari pengrajin terpercaya.</p>
                        </div>
                        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                            {['Semua', 'Kemeja', 'Kain', 'Gaun', 'Blouse', 'Tunik', 'Outer'].map(cat => (
                                <button 
                                    key={cat} 
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all shadow-sm whitespace-nowrap ${
                                        activeCategory === cat 
                                        ? 'bg-slate-900 text-white border-slate-900' 
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredBatiks.map((batik) => (
                            <div key={batik._id} className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                <Link to={`/produk/${batik._id}`} className="block relative aspect-[3/4] overflow-hidden">
                                    <img 
                                        src={batik.image.startsWith('http') || batik.image.startsWith('/') ? (batik.image.startsWith('http') ? batik.image : `http://localhost:5000${batik.image}`) : `http://localhost:5000/uploads/${batik.image}`} 
                                        alt={batik.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {batik.origin}
                                    </div>
                                </Link>
                                <div className="p-6 space-y-4">
                                    <Link to={`/produk/${batik._id}`} className="block hover:text-amber-600 transition-colors">
                                        <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">{batik.motif}</p>
                                        <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{batik.name}</h3>
                                    </Link>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xl font-black text-slate-900">
                                            Rp {batik.price.toLocaleString()}
                                        </p>
                                        <button 
                                            onClick={() => handleBuy(batik)}
                                            className="p-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl transition-all shadow-lg shadow-amber-500/20"
                                        >
                                            <MessageCircle size={20} fill="currentColor" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center pt-8">
                        <Link to="/koleksi" className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-amber-600 transition-all uppercase tracking-widest text-sm">
                            Lihat Semua Koleksi
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-800 pb-16 mb-12">
                    <div className="space-y-6">
                        <h2 className="text-2xl font-black tracking-tighter text-amber-500">{settings?.storeName || 'NusaBatik'}</h2>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            {settings?.description || 'Melestarikan budaya melalui mahakarya tekstil terbaik Indonesia.'}
                        </p>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-bold uppercase tracking-widest text-xs">Hubungi Kami</h4>
                        <div className="text-slate-400 text-sm space-y-4 leading-relaxed">
                            <p>{settings?.address || 'Indonesia'}</p>
                            <p className="font-bold text-white">WA: +{settings?.whatsapp}</p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-bold uppercase tracking-widest text-xs">Jam Operasional</h4>
                        <div className="text-slate-400 text-sm space-y-2">
                            <p>Senin - Jumat: 09:00 - 18:00</p>
                            <p>Sabtu: 10:00 - 16:00</p>
                            <p>Minggu: Tutup</p>
                        </div>
                    </div>
                </div>
                <p className="text-center text-slate-600 text-xs uppercase tracking-widest font-medium">
                    &copy; 2024 {settings?.storeName}. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
};

export default Home;
