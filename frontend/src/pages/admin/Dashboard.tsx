import React, { useEffect, useState } from 'react';
import { ShoppingBag, Users, DollarSign, TrendingUp, Package } from 'lucide-react';
import api from '../../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/batiks');
                setStats(prev => ({
                    ...prev,
                    totalProducts: data.count
                }));
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { name: 'Total Produk', value: stats.totalProducts, icon: <Package className="text-amber-600" />, color: 'bg-amber-100' },
        { name: 'Total Pendapatan', value: 'Rp 0', icon: <DollarSign className="text-emerald-600" />, color: 'bg-emerald-100' },
        { name: 'Pesanan Baru', value: '0', icon: <ShoppingBag className="text-blue-600" />, color: 'bg-blue-100' },
        { name: 'Total Pelanggan', value: '0', icon: <Users className="text-purple-600" />, color: 'bg-purple-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h2>
                <p className="text-slate-500">Selamat datang kembali, Admin! Berikut ringkasan toko Anda hari ini.</p>
            </div>

            {/* Statistik Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card) => (
                    <div key={card.name} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 transition-all hover:shadow-md hover:-translate-y-1">
                        <div className={`p-4 rounded-2xl ${card.color}`}>
                            {card.icon}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{card.name}</p>
                            <h3 className="text-2xl font-bold text-slate-800">{card.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Aktivitas Terbaru */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Penjualan Terakhir</h3>
                        <button className="text-amber-600 font-semibold text-sm hover:underline">Lihat Semua</button>
                    </div>
                    <div className="text-center py-12 text-slate-400 italic">
                        <TrendingUp size={48} className="mx-auto mb-4 opacity-20" />
                        Belum ada transaksi baru hari ini.
                    </div>
                </div>

                {/* Stok Menipis */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-800 mb-6">Stok Menipis</h3>
                    <div className="text-center py-12 text-slate-400 italic text-sm">
                        Semua stok produk aman.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
