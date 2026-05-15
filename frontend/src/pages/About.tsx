import React, { useEffect, useState } from 'react';
import { ShieldCheck, Heart, Award, Users } from 'lucide-react';
import Navbar from '../components/buyer/Navbar';
import api from '../services/api';

const About = () => {
    const [settings, setSettings] = useState<any>(null);

    useEffect(() => {
        api.get('/settings').then(res => setSettings(res.data.data));
    }, []);

    return (
        <div className="bg-white min-h-screen">
            <Navbar storeName={settings?.storeName || 'NusaBatik'} logo={settings?.logo} />
            
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-24">
                {/* Hero Story */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-widest">
                            Our Story
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
                            Melestarikan Warisan, Menyulam Masa Depan.
                        </h1>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            {settings?.storeName || 'NusaBatik'} lahir dari kecintaan mendalam terhadap kekayaan budaya Nusantara. Kami percaya bahwa batik bukan sekadar kain, melainkan sebuah narasi yang menghubungkan kita dengan leluhur dan identitas bangsa.
                        </p>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            Setiap motif yang kami kurasi memiliki makna mendalam, dikerjakan oleh tangan-tangan terampil pengrajin lokal yang mendedikasikan hidupnya untuk keaslian dan kualitas terbaik.
                        </p>
                    </div>
                    <div className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl">
                        <img 
                            src="https://images.unsplash.com/photo-1574271143515-5cddf8da19de?q=80&w=1000" 
                            alt="Batik Craftsmanship"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Values */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 space-y-4 hover:shadow-xl transition-all">
                        <div className="w-14 h-14 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <ShieldCheck size={28} />
                        </div>
                        <h3 className="text-xl font-bold">Kualitas Autentik</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Hanya menyediakan batik asli dengan teknik pengerjaan tradisional yang terjamin.</p>
                    </div>
                    <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 space-y-4 hover:shadow-xl transition-all">
                        <div className="w-14 h-14 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <Heart size={28} />
                        </div>
                        <h3 className="text-xl font-bold">Pemberdayaan</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Bekerja sama langsung dengan UMKM dan pengrajin batik dari berbagai pelosok negeri.</p>
                    </div>
                    <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 space-y-4 hover:shadow-xl transition-all">
                        <div className="w-14 h-14 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <Award size={28} />
                        </div>
                        <h3 className="text-xl font-bold">Desain Eksklusif</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Memadukan motif klasik dengan siluet modern untuk gaya hidup masa kini.</p>
                    </div>
                    <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 space-y-4 hover:shadow-xl transition-all">
                        <div className="w-14 h-14 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <Users size={28} />
                        </div>
                        <h3 className="text-xl font-bold">Kepuasan Pelanggan</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Memberikan layanan terbaik untuk memastikan pengalaman belanja Anda berkesan.</p>
                    </div>
                </div>

                {/* Mission */}
                <div className="bg-slate-900 rounded-[50px] p-12 md:p-20 text-center space-y-8 text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <img src="https://www.transparenttextures.com/patterns/batik-fractal.png" alt="pattern" className="w-full h-full object-cover invert" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">Visi & Misi Kami</h2>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed italic">
                        "Menjadi jembatan utama yang menghubungkan keindahan batik tradisional Indonesia dengan pasar global, sambil tetap menjaga kelestarian budaya dan kesejahteraan pengrajin."
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
