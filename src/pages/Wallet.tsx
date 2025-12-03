import React from 'react';
import Header from '../components/Header';
import { CreditCard, Wallet as WalletIcon, ShoppingBag, Plus, History, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Wallet: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header title="Mi Billetera" />
      
      <div className="p-4 space-y-6">
        
        {/* Money Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <p className="text-gray-500 font-medium text-sm mb-1">Saldo Disponible</p>
                    <h2 className="text-4xl font-extrabold text-gray-900">$4.500</h2>
                </div>
                <div className="bg-gray-100 p-2 rounded-full">
                    <WalletIcon className="text-gray-700" size={24} />
                </div>
            </div>
            
            <div className="flex gap-3">
                <button className="flex-1 bg-metro-red text-white py-2.5 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:bg-red-700 transition">
                    <Plus size={18} /> Cargar
                </button>
                <button 
                    onClick={() => navigate('/history')}
                    className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                >
                    <History size={18} /> Historial
                </button>
            </div>
        </div>

        {/* Points Card (Highlighted) */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-lg text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10"></div>
            
            <div className="flex justify-between items-center mb-2 relative z-10">
                <div className="flex items-center gap-2">
                    <Crown size={20} className="text-yellow-400" />
                    <span className="font-bold text-yellow-400 tracking-wider text-sm">METRO REWARDS</span>
                </div>
            </div>

            <div className="mb-6 relative z-10">
                <p className="text-gray-400 text-sm mb-1">Mis Puntos Bip</p>
                <h2 className="text-4xl font-black text-white">1.250 <span className="text-lg font-medium text-gray-400">pts</span></h2>
            </div>

            <button 
                onClick={() => navigate('/rewards')}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all group-active:scale-[0.98]"
            >
                <ShoppingBag size={20} className="text-yellow-400" />
                Canjear Puntos por Beneficios
            </button>
        </div>

        {/* Cards Section */}
        <div>
            <h3 className="font-bold text-lg text-gray-900 mb-3">Mis Tarjetas</h3>
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-4 shadow-sm">
                 <div className="w-12 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white text-[8px] font-bold tracking-widest relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400"></div>
                    BIP!
                 </div>
                 <div className="flex-1">
                    <p className="font-bold text-gray-900">Tarjeta Bip! Clásica</p>
                    <p className="text-xs text-gray-500">**** 4582</p>
                 </div>
                 <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">Activa</span>
            </div>
            <button className="w-full mt-3 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gray-400 transition">
                <Plus size={18} /> Agregar nueva tarjeta
            </button>
        </div>

      </div>
    </div>
  );
};

export default Wallet;