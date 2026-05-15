import React from 'react';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ storeName, logo }: { storeName: string, logo?: string }) => {
    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="text-2xl font-black tracking-tighter text-slate-900 flex items-center gap-2">
                    {logo ? (
                        <img src={logo.startsWith('http') ? logo : `http://localhost:5000${logo}`} alt="Logo" className="w-8 h-8 object-contain" />
                    ) : (
                        <span className="w-8 h-8 bg-amber-500 rounded-lg"></span>
                    )}
                    {storeName.toUpperCase()}
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600 uppercase tracking-widest">
                    <Link to="/koleksi" className="hover:text-amber-600 transition-colors">Koleksi</Link>
                    <Link to="/tentang" className="hover:text-amber-600 transition-colors">Tentang Kami</Link>
                    <Link to="/kontak" className="hover:text-amber-600 transition-colors">Kontak</Link>
                </div>

                <div className="flex items-center gap-5">
                    <button className="text-slate-600 hover:text-amber-600 transition-colors relative">
                        <ShoppingCart size={22} />
                        <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                    </button>
                    <button className="md:hidden text-slate-600">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
