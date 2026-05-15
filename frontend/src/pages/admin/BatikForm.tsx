import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import api from '../../services/api';
import Swal from 'sweetalert2';

const BatikForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        motif: '',
        origin: '',
        price: '',
        stock: '',
        category: 'Kain',
        description: ''
    });

    useEffect(() => {
        if (isEdit && id) {
            const fetchBatik = async () => {
                try {
                    const { data } = await api.get(`/batiks/${id}`);
                    const batik = data.data;
                    setFormData({
                        name: batik.name,
                        motif: batik.motif,
                        origin: batik.origin,
                        price: batik.price.toString(),
                        stock: batik.stock.toString(),
                        category: batik.category,
                        description: batik.description
                    });
                    if (batik.image) {
                        setImagePreview(batik.image.startsWith('http') ? batik.image : `http://localhost:5000${batik.image}`);
                    }
                } catch (error: any) {
                    Swal.fire('Error', 'Gagal memuat data batik', 'error');
                }
            };
            fetchBatik();
        }
    }, [isEdit, id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = imagePreview || 'placeholder.jpg';

            // 1. Upload Gambar jika ada file baru dipilih
            if (imageFile) {
                const uploadData = new FormData();
                uploadData.append('image', imageFile);
                const { data } = await api.post('/upload', uploadData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                imageUrl = data.imageUrl;
            }

            const payload = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                image: imageUrl
            };

            // 2. Simpan atau Update Data Batik
            if (isEdit) {
                await api.put(`/batiks/${id}`, payload);
            } else {
                await api.post('/batiks', payload);
            }

            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: isEdit ? 'Data batik telah diperbarui.' : 'Produk batik baru telah ditambahkan.',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/admin/batiks');
        } catch (error: any) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: error.response?.data?.message || 'Terjadi kesalahan'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
            >
                <ArrowLeft size={20} />
                Kembali ke Daftar
            </button>

            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-slate-800">
                    {isEdit ? 'Edit Produk Batik' : 'Tambah Batik Baru'}
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Bagian Upload Gambar */}
                <div className="md:col-span-1 space-y-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                        <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wider">Foto Produk</label>
                        
                        <div className="relative group aspect-square rounded-xl bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center transition-all hover:border-amber-500/50">
                            {imagePreview ? (
                                <>
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                    <button 
                                        type="button"
                                        onClick={() => { setImagePreview(null); setImageFile(null); }}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={16} />
                                    </button>
                                </>
                            ) : (
                                <label className="cursor-pointer flex flex-col items-center gap-2 text-slate-400 group-hover:text-amber-500">
                                    <Upload size={40} />
                                    <span className="text-xs font-medium">Klik untuk upload</span>
                                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                                </label>
                            )}
                        </div>
                        <p className="mt-3 text-[10px] text-slate-400 text-center uppercase tracking-tighter">Maksimal 2MB (JPG, PNG)</p>
                    </div>
                </div>

                {/* Bagian Form Data */}
                <div className="md:col-span-2 space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Nama Produk</label>
                            <input 
                                required name="name" value={formData.name} onChange={handleInputChange}
                                type="text" placeholder="Masukkan nama produk" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Kategori</label>
                            <select 
                                name="category" value={formData.category} onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                            >
                                <option value="Kain">Kain</option>
                                <option value="Kemeja">Kemeja</option>
                                <option value="Gaun">Gaun</option>
                                <option value="Aksesori">Aksesori</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Motif</label>
                            <input 
                                required name="motif" value={formData.motif} onChange={handleInputChange}
                                type="text" placeholder="Contoh: Parang" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Asal Daerah</label>
                            <input 
                                required name="origin" value={formData.origin} onChange={handleInputChange}
                                type="text" placeholder="Contoh: Pekalongan" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Harga (Rp)</label>
                            <input 
                                required name="price" value={formData.price} onChange={handleInputChange}
                                type="number" placeholder="0" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-bold"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Stok</label>
                            <input 
                                required name="stock" value={formData.stock} onChange={handleInputChange}
                                type="number" placeholder="0" 
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Deskripsi</label>
                        <textarea 
                            required name="description" value={formData.description} onChange={handleInputChange}
                            rows={4} placeholder="Jelaskan detail produk batik ini..." 
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                        ></textarea>
                    </div>

                    <button 
                        disabled={loading}
                        type="submit" 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl disabled:bg-slate-400"
                    >
                        {loading ? 'Menyimpan...' : (
                            <>
                                <Save size={20} />
                                Simpan Produk Batik
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BatikForm;
