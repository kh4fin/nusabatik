import React, { useEffect, useState } from 'react';
import { Save, Store, MapPin, Phone, Info, MessageSquare } from 'lucide-react';
import api from '../../services/api';
import Swal from 'sweetalert2';

const Settings = () => {
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [bannerPreview, setBannerPreview] = useState<string | null>(null);
    const [bannerFile, setBannerFile] = useState<File | null>(null);
    const [formData, setFormData] = useState({
        storeName: '',
        description: '',
        address: '',
        whatsapp: '',
        bannerText: '',
        bannerImage: '',
        logo: ''
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                if (data.data) {
                    setFormData({
                        storeName: data.data.storeName || '',
                        description: data.data.description || '',
                        address: data.data.address || '',
                        whatsapp: data.data.whatsapp || '',
                        bannerText: data.data.bannerText || '',
                        bannerImage: data.data.bannerImage || '',
                        logo: data.data.logo || ''
                    });
                    if (data.data.bannerImage) {
                        setBannerPreview(data.data.bannerImage.startsWith('http') ? data.data.bannerImage : `http://localhost:5000${data.data.bannerImage}`);
                    }
                    if (data.data.logo) {
                        setLogoPreview(data.data.logo.startsWith('http') ? data.data.logo : `http://localhost:5000${data.data.logo}`);
                    }
                }
                setFetching(false);
            } catch (error) {
                console.error('Error fetching settings:', error);
                setFetching(false);
            }
        };
        fetchSettings();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setLogoFile(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setBannerFile(file);
            setBannerPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let finalBannerUrl = formData.bannerImage;
            let finalLogoUrl = formData.logo;

            // Upload logo baru jika ada
            if (logoFile) {
                const uploadData = new FormData();
                uploadData.append('image', logoFile);
                const { data } = await api.post('/upload', uploadData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                finalLogoUrl = data.imageUrl;
            }

            // Upload banner baru jika ada
            if (bannerFile) {
                const uploadData = new FormData();
                uploadData.append('image', bannerFile);
                const { data } = await api.post('/upload', uploadData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                finalBannerUrl = data.imageUrl;
            }

            await api.put('/settings', { ...formData, bannerImage: finalBannerUrl, logo: finalLogoUrl });
            Swal.fire({
                icon: 'success',
                title: 'Tersimpan!',
                text: 'Pengaturan toko berhasil diperbarui.',
                timer: 2000,
                showConfirmButton: false
            });
        } catch (error: any) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.response?.data?.message || 'Gagal menyimpan pengaturan'
            });
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="p-8 text-center text-slate-400 italic">Memuat pengaturan...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Pengaturan Toko</h2>
                <p className="text-slate-500">Kelola informasi publik dan identitas toko online NusaBatik Anda.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
                    {/* Logo & Brand */}
                    <div className="flex flex-col md:flex-row gap-8 items-center border-b border-slate-100 pb-8">
                        <div className="relative group w-32 h-32 rounded-3xl bg-slate-100 overflow-hidden border-2 border-dashed border-slate-200 flex items-center justify-center">
                            {logoPreview ? (
                                <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-2" />
                            ) : (
                                <div className="text-slate-400 text-[10px] text-center font-bold uppercase p-2">Upload Logo</div>
                            )}
                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <label className="text-white text-xs font-bold cursor-pointer">
                                    Edit
                                    <input type="file" className="hidden" accept="image/*" onChange={handleLogoChange} />
                                </label>
                            </div>
                        </div>
                        <div className="flex-1 space-y-4 text-center md:text-left">
                            <h3 className="font-bold text-lg text-slate-800">Logo Toko</h3>
                            <p className="text-sm text-slate-500">Logo ini akan muncul di Navbar dan Sidebar Admin. Gunakan file PNG transparan untuk hasil terbaik.</p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 text-amber-600 mb-2">
                            <Store size={20} />
                            <h3 className="font-bold uppercase tracking-widest text-sm">Profil Toko</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Nama Toko</label>
                                <input 
                                    required name="storeName" value={formData.storeName} onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                                    placeholder="Masukkan nama toko"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Nomor WhatsApp</label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+</span>
                                    <input 
                                        required name="whatsapp" value={formData.whatsapp} onChange={handleInputChange}
                                        className="w-full pl-8 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                                        placeholder="628xxxxxxxxxx"
                                    />
                                </div>
                                <p className="text-[10px] text-slate-400 ml-1 italic">*Gunakan kode negara (Contoh: 62812...)</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Deskripsi Singkat Toko</label>
                            <textarea 
                                name="description" value={formData.description} onChange={handleInputChange}
                                rows={2} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                                placeholder="Jelaskan apa yang Anda jual..."
                            ></textarea>
                        </div>
                    </div>

                    <hr className="border-slate-100" />

                    {/* Alamat & Promo */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 text-amber-600 mb-2">
                            <MapPin size={20} />
                            <h3 className="font-bold uppercase tracking-widest text-sm">Alamat & Branding</h3>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Alamat Lengkap</label>
                            <textarea 
                                name="address" value={formData.address} onChange={handleInputChange}
                                rows={3} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                                placeholder="Alamat fisik toko (jika ada)..."
                            ></textarea>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Teks Banner Utama</label>
                            <input 
                                name="bannerText" value={formData.bannerText} onChange={handleInputChange}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all"
                                placeholder="Teks promo yang muncul di halaman depan..."
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="text-sm font-bold text-slate-700 ml-1">Gambar Hero/Banner</label>
                            <div className="relative group overflow-hidden rounded-3xl bg-slate-100 aspect-video border-2 border-dashed border-slate-200 flex items-center justify-center">
                                {bannerPreview ? (
                                    <img src={bannerPreview} alt="Banner Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-slate-400 text-sm">Pilih gambar untuk banner (Rekomendasi 16:9)</div>
                                )}
                                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <label className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold cursor-pointer hover:bg-slate-100 transition-colors">
                                        Ganti Gambar
                                        <input type="file" className="hidden" accept="image/*" onChange={handleBannerChange} />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button 
                        disabled={loading}
                        type="submit" 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-slate-900/10 disabled:bg-slate-400"
                    >
                        {loading ? 'Menyimpan...' : (
                            <>
                                <Save size={22} />
                                SIMPAN PERUBAHAN
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;
