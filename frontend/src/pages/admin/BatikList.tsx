import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import api from '../../services/api';
import Swal from 'sweetalert2';

interface Batik {
    _id: string;
    name: string;
    motif: string;
    origin: string;
    price: number;
    stock: number;
    image: string;
    category: string;
}

const BatikList = () => {
    const [batiks, setBatiks] = useState<Batik[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBatiks = async () => {
        try {
            const { data } = await api.get('/batiks');
            setBatiks(data.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching batiks:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        const result = await Swal.fire({
            title: 'Apakah Anda yakin?',
            text: "Data batik yang dihapus tidak bisa dikembalikan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#f59e0b',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal'
        });

        if (result.isConfirmed) {
            try {
                await api.delete(`/batiks/${id}`);
                Swal.fire('Terhapus!', 'Data batik telah dihapus.', 'success');
                fetchBatiks();
            } catch (error: any) {
                Swal.fire('Gagal!', error.response?.data?.message || 'Gagal menghapus data.', 'error');
            }
        }
    };

    useEffect(() => {
        fetchBatiks();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800">Kelola Koleksi Batik</h2>
                    <p className="text-slate-500">Total {batiks.length} produk dalam inventaris</p>
                </div>
                <Link to="/admin/batiks/add" className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-amber-500/30">
                    <Plus size={20} />
                    Tambah Batik Baru
                </Link>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Cari batik atau motif..." 
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                        />
                    </div>
                    <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
                        <Filter size={20} />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-600 uppercase text-sm font-semibold">
                            <tr>
                                <th className="p-4">Produk</th>
                                <th className="p-4">Motif & Asal</th>
                                <th className="p-4">Harga</th>
                                <th className="p-4">Stok</th>
                                <th className="p-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr><td colSpan={5} className="p-8 text-center text-slate-400 italic">Memuat data...</td></tr>
                            ) : batiks.length === 0 ? (
                                <tr><td colSpan={5} className="p-8 text-center text-slate-400 italic">Belum ada data batik.</td></tr>
                            ) : (
                                batiks.map((batik) => (
                                    <tr key={batik._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                                                    <img 
                                                        src={batik.image.startsWith('http') || batik.image.startsWith('/') ? (batik.image.startsWith('http') ? batik.image : `http://localhost:5000${batik.image}`) : `http://localhost:5000/uploads/${batik.image}`} 
                                                        alt={batik.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800">{batik.name}</div>
                                                    <div className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full inline-block mt-1 font-medium">
                                                        {batik.category}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-slate-600">
                                            <div className="text-sm font-medium">{batik.motif}</div>
                                            <div className="text-xs text-slate-400">{batik.origin}</div>
                                        </td>
                                        <td className="p-4 font-bold text-slate-800">
                                            Rp {batik.price.toLocaleString()}
                                        </td>
                                        <td className="p-4">
                                            <span className={`font-medium ${batik.stock < 5 ? 'text-red-500' : 'text-slate-600'}`}>
                                                {batik.stock} pcs
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex justify-center gap-2">
                                                <Link to={`/admin/batiks/edit/${batik._id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                    <Edit size={18} />
                                                </Link>
                                                <button 
                                                    onClick={() => handleDelete(batik._id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BatikList;
