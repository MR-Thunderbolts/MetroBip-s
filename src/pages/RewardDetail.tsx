import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Coffee, Calendar, Gavel } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const RewardDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isRedeemed, setIsRedeemed] = useState(false);

  // Mock data fetching based on ID
  const reward = {
    title: 'Combo Café + Muffin',
    partner: 'Dunkin Donuts',
    cost: 450,
    description: 'Disfruta de un café mediano del día más un muffin a elección en cualquier sucursal Dunkin ubicada dentro de la red de Metro.',
    validity: 'Válido por 7 días desde el canje.',
    terms: 'No acumulable con otras promociones. Sujeto a disponibilidad en el local.'
  };

  const handleRedeem = () => {
      // Simulate API call
      setTimeout(() => {
          setIsRedeemed(true);
      }, 500);
  };

  if (isRedeemed) {
      return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Canje Exitoso!</h2>
              <p className="text-gray-500 mb-8">Tu código ha sido generado y guardado en tu billetera.</p>
              
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-4 rounded-xl w-full mb-8">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Tu Código</p>
                  <p className="text-2xl font-mono font-black text-gray-800 tracking-widest">DUN-4492-X</p>
              </div>

              <button 
                onClick={() => navigate('/wallet')}
                className="w-full bg-metro-red text-white py-3 rounded-xl font-bold hover:bg-red-700 transition"
              >
                  Volver a la Billetera
              </button>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-white relative flex flex-col">
      <div className="h-64 bg-orange-500 relative flex items-center justify-center">
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 p-2 bg-black/20 text-white rounded-full hover:bg-black/30 transition-colors backdrop-blur-md z-50"
        >
          <ArrowLeft size={24} />
        </button>
        <Coffee size={96} className="text-white/50" />
      </div>

      <div className="flex-1 -mt-6 bg-white rounded-t-3xl p-6 relative z-10">
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <div className="flex justify-between items-start mb-2">
            <span className="text-orange-500 font-bold text-sm tracking-wide bg-orange-50 px-2 py-1 rounded-md">{reward.partner}</span>
            <div className="flex items-center gap-1">
                <span className="text-metro-red font-black text-2xl">{reward.cost}</span>
                <span className="text-gray-500 text-sm font-bold mt-1">pts</span>
            </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">{reward.title}</h1>
        
        <p className="text-gray-600 leading-relaxed mb-6">
            {reward.description}
        </p>

        <div className="space-y-4 mb-8">
            <div className="flex gap-3">
                <div className="w-8 flex justify-center"><Calendar size={20} className="text-gray-400" /></div>
                <div>
                    <h4 className="font-bold text-sm text-gray-900">Validez</h4>
                    <p className="text-sm text-gray-500">{reward.validity}</p>
                </div>
            </div>
            <div className="flex gap-3">
                <div className="w-8 flex justify-center"><Gavel size={20} className="text-gray-400" /></div>
                <div>
                    <h4 className="font-bold text-sm text-gray-900">Términos</h4>
                    <p className="text-sm text-gray-500">{reward.terms}</p>
                </div>
            </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-100 bg-white sticky bottom-0 z-20">
          <button 
            onClick={handleRedeem}
            className="w-full bg-metro-red text-white py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-red-200 hover:bg-red-700 transition active:scale-[0.98]"
          >
              Canjear por {reward.cost} pts
          </button>
      </div>
    </div>
  );
};

export default RewardDetail;