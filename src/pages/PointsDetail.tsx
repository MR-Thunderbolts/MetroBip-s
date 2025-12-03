import React from 'react';
import Header from '../components/Header';
import { PartyPopper } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PointsDetail: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-24 relative">
      <Header title="Puntos Obtenidos" />

      <div className="px-4 flex flex-col items-center">
        {/* Red Card */}
        <div className="w-full bg-metro-red text-white rounded-3xl p-8 flex flex-col items-center shadow-lg text-center relative overflow-hidden mb-6">
          <p className="text-white/80 text-sm mb-1 font-medium">Puntos Obtenidos</p>
          <h2 className="text-5xl font-black mb-2">500 Bip's</h2>
          <p className="text-sm font-medium">¡Gracias por usar Metro Muv!</p>

          {/* Decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>

        {/* Details Card */}
        <div className="w-full bg-white rounded-2xl shadow-sm p-5 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
              <PartyPopper size={24} className="text-metro-red" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Evento</p>
              <p className="text-lg font-bold text-gray-900 leading-tight">Festival de Teatro Urbano</p>
            </div>
          </div>

          <div className="h-px w-full bg-gray-100 mb-6"></div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Fecha del evento</span>
              <span className="font-semibold text-gray-900">15 de Agosto, 2024</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Estado</span>
              <span className="font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full text-xs">Acreditado</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">ID de Transacción</span>
              <span className="font-mono text-gray-900 text-xs">TRX-METRO-A4B7C1</span>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="w-full bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-2">Términos y Condiciones</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Los puntos Bip se obtienen por participar en eventos culturales asociados. Cada Punto Bip equivale a 1 peso chileno. Los puntos serán acreditados en tu billetera en un plazo de 72 horas hábiles post-evento. No acumulable con otras promociones.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PointsDetail;