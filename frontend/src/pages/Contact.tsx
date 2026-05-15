import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Globe, MessageCircle, Share2, Send } from 'lucide-react';
import Navbar from '../components/buyer/Navbar';
import api from '../services/api';
import Swal from 'sweetalert2';

const Contact = () => {
    const [settings, setSettings] = useState<any>(null);

    useEffect(() => {
        api.get('/settings').then(res => setSettings(res.data.data));
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        Swal.fire({
            icon: 'success',
            title: 'Pesan Terkirim!',
            text: 'Terima kasih telah menghubungi kami. Kami akan segera membalas pesan Anda.',
            confirmButtonColor: '#d97706'
        });
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="bg-white min-h-screen">
            <Navbar storeName={settings?.storeName || 'NusaBatik'} logo={settings?.logo} />
            
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-20">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h1 className="text-5xl font-black tracking-tighter">Hubungi Kami</h1>
                    <p className="text-slate-500 text-lg">
                        Punya pertanyaan atau ingin melakukan pemesanan khusus? Kami siap membantu Anda kapan saja.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex items-start gap-6">
                            <div className="w-12 h-12 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-[10px] mb-1">Telepon / WA</h4>
                                <p className="text-slate-600 font-medium">+{settings?.whatsapp}</p>
                            </div>
                        </div>
                        <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex items-start gap-6">
                            <div className="w-12 h-12 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-[10px] mb-1">Email</h4>
                                <p className="text-slate-600 font-medium">hello@{settings?.storeName?.toLowerCase().replace(/\s/g, '') || 'nusabatik'}.com</p>
                            </div>
                        </div>
                        <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex items-start gap-6">
                            <div className="w-12 h-12 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-[10px] mb-1">Lokasi Toko</h4>
                                <p className="text-slate-600 font-medium leading-relaxed">{settings?.address}</p>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="pt-6 space-y-4">
                            <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs px-2">Media Sosial</h4>
                            <div className="flex gap-4">
                                {[Globe, MessageCircle, Share2].map((Icon, idx) => (
                                    <button key={idx} className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                                        <Icon size={20} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-slate-900 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        
                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Lengkap</label>
                                    <input 
                                        type="text" required
                                        className="w-full bg-slate-800 border border-slate-700 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Alamat Email</label>
                                    <input 
                                        type="email" required
                                        className="w-full bg-slate-800 border border-slate-700 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Pesan Anda</label>
                                <textarea 
                                    rows={5} required
                                    className="w-full bg-slate-800 border border-slate-700 text-white px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda di sini..."
                                ></textarea>
                            </div>
                            <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl shadow-amber-500/20 uppercase tracking-widest">
                                <Send size={20} />
                                Kirim Pesan
                            </button>
                        </form>
                    </div>
                </div>

                {/* Placeholder Map */}
                <div className="rounded-[40px] overflow-hidden bg-slate-100 aspect-video md:aspect-[21/9] relative group">
                    <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200" alt="map placeholder" className="w-full h-full object-cover grayscale opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-4">
                            <MapPin className="text-amber-600" size={32} />
                            <div>
                                <h4 className="font-black text-slate-900">Kunjungi Galeri Kami</h4>
                                <p className="text-sm text-slate-500">Lihat koleksi langsung di galeri fisik kami.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
