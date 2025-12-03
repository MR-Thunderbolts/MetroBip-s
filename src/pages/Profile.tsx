import React from 'react';
import Header from '../components/Header';
import { Camera, Mail, Phone, MapPin, User, ChevronRight } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Header title="Mi Perfil" />
      
      <div className="p-4 flex flex-col items-center">
        <div className="relative mb-6 mt-4">
          <div className="w-28 h-28 bg-gray-200 rounded-full overflow-hidden border-4 border-white shadow-sm">
             <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">
                <User size={48} />
             </div>
          </div>
          <button className="absolute bottom-0 right-0 bg-metro-red text-white p-2 rounded-full border-2 border-white shadow-md">
            <Camera size={18} />
          </button>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900">Maxi Usuario</h2>
        <p className="text-gray-500 text-sm">Miembro desde 2023</p>
      </div>

      <div className="px-4 space-y-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">Información Personal</h3>
            
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
                        <Mail size={20} />
                    </div>
                    <div className="flex-1 border-b border-gray-50 pb-2">
                        <p className="text-xs text-gray-400 font-medium">Correo Electrónico</p>
                        <p className="text-sm text-gray-900 font-medium">maxi@ejemplo.com</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
                        <Phone size={20} />
                    </div>
                    <div className="flex-1 border-b border-gray-50 pb-2">
                        <p className="text-xs text-gray-400 font-medium">Teléfono</p>
                        <p className="text-sm text-gray-900 font-medium">+56 9 1234 5678</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
                        <MapPin size={20} />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-gray-400 font-medium">Comuna</p>
                        <p className="text-sm text-gray-900 font-medium">Providencia, Santiago</p>
                    </div>
                </div>
            </div>
        </div>

        <button className="w-full bg-white text-metro-red py-3 rounded-xl border border-metro-red/20 font-bold shadow-sm flex items-center justify-center">
            Editar Perfil
        </button>
      </div>
    </div>
  );
};

export default Profile;