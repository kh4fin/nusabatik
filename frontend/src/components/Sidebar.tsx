import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, Palmtree } from 'lucide-react';
import Swal from 'sweetalert2';
import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [logo, setLogo] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                if (data.data.logo) {
                    setLogo(data.data.logo.startsWith('http') ? data.data.logo : `http://localhost:5000${data.data.logo}`);
                }
            } catch (error) {
                console.error('Error fetching logo for sidebar:', error);
            }
        };
        fetchSettings();
    }, []);

    const handleLogout = () => {
        Swal.fire({
            title: 'Keluar?',
            text: "Anda harus login kembali untuk mengakses panel ini.",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#f59e0b',
            cancelButtonColor: '#64748b',
            confirmButtonText: 'Ya, Keluar',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
            }
        });
    };

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
        { name: 'Kelola Batik', icon: <ShoppingBag size={20} />, path: '/admin/batiks' },
        { name: 'Pelanggan', icon: <Users size={20} />, path: '/admin/customers' },
        { name: 'Pengaturan', icon: <Settings size={20} />, path: '/admin/settings' },
    ];

    return (
        <div className="w-64 h-screen bg-slate-900 text-white flex flex-col fixed left-0 top-0 shadow-xl">
            <div className="p-6 flex items-center gap-3 border-b border-slate-800">
                <div className="bg-amber-500 p-2 rounded-lg flex items-center justify-center w-10 h-10 overflow-hidden">
                    {logo ? (
                        <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                        <Palmtree size={24} className="text-slate-900" />
                    )}
                </div>
                <h1 className="text-xl font-bold tracking-wider text-amber-500">NUSA BATIK</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-200 ${
                            location.pathname === item.path
                                ? 'bg-amber-500 text-slate-900 font-semibold shadow-lg shadow-amber-500/20'
                                : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-4 p-3 w-full rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
                >
                    <LogOut size={20} />
                    <span>Keluar</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
