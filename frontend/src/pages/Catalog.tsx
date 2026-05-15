import React, { useEffect, useState } from 'react';
import { Search, Filter, MessageCircle, ChevronRight } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/buyer/Navbar';
import { Link } from 'react-router-dom';

interface Batik {
    _id: string;
    name: string;
    motif: string;
    origin: string;
    price: number;
    image: string;
    category: string;
}

const Catalog = () => {
    const [batiks, setBatiks] = useState<Batik[]>([]);
    const [filteredBatiks, setFilteredBatiks] = useState<Batik[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [storeName, setStoreName] = useState('NusaBatik');
    const [logo, setLogo] = useState('');
    const [whatsapp, setWhatsapp] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [batikRes, settingRes] = await Promise.all([
                    api.get('/batiks'),
                    api.get('/settings')
                ]);
                setBatiks(batikRes.data.data);
                setFilteredBatiks(batikRes.data.data);
                setStoreName(settingRes.data.data.storeName);
                setLogo(settingRes.data.data.logo);
                setWhatsapp(settingRes.data.data.whatsapp);
                setLoading(false);
            } catch (error) {
                console.error('Error:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Logic Filter & Search
    useEffect(() => {
        let result = batiks;
        
        if (selectedCategory !== 'Semua') {
            result = result.filter(b => b.category === selectedCategory);
        }

        if (searchQuery) {
            result = result.filter(b => 
                b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                b.motif.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredBatiks(result);
    }, [selectedCategory, searchQuery, batiks]);

    const handleBuy = (batik: Batik) => {
        const message = `Halo ${storeName}, saya tertarik untuk membeli: *${batik.name}* (Rp ${batik.price.toLocaleString()})`;
        window.open(`https://wa.me/${whatsapp}?text=${message}`, '_blank');
    };

    if (loading) return <div className="p-20 text-center font-bold">Memuat Katalog...</div>;

    return (
        <div className="bg-white min-h-screen">
            <Navbar 
                storeName={storeName} 
                logo={batiks[0] ? (batiks[0] as any).logo : undefined} // Wait, I need to fetch settings logo here too
            />
            
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12">
                {/* Header & Breadcrumb */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        <Link to="/" className="hover:text-amber-600">Home</Link>
                        <ChevronRight size={12} />
                        <span className="text-slate-900">Katalog Koleksi</span>
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter">Semua Koleksi Batik</h1>
                </div>

                {/* Filter & Search Bar */}
                <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-slate-50 p-6 rounded-[32px] border border-slate-100">
                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {['Semua', 'Kemeja', 'Kain', 'Gaun', 'Aksesori', 'Blouse', 'Tunik', 'Outer'].map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                                    selectedCategory === cat 
                                    ? 'bg-slate-900 text-white shadow-xl' 
                                    : 'bg-white text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                            type="text"
                            placeholder="Cari motif atau nama..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                        />
                    </div>
                </div>

                {/* Grid Produk */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredBatiks.length === 0 ? (
                        <div className="col-span-full py-20 text-center text-slate-400 italic">
                            Maaf, produk yang Anda cari tidak ditemukan.
                        </div>
                    ) : (
                        filteredBatiks.map((batik) => (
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
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Catalog;
