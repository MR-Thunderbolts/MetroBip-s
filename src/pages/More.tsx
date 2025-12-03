import React from 'react';
import { ArrowLeft, User, ChevronRight, Settings, Star, LifeBuoy, Gavel, Info, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import ListItem from '../design-system/molecules/ListItem';

const More: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: 'Mi Perfil', onClick: () => navigate('/profile') },
    { icon: Settings, label: 'Configuración', onClick: () => navigate('/settings') },
    {
      icon: Star,
      label: "Misiones Bip's",
      onClick: () => navigate('/missions'),
      highlight: true
    },
    { icon: LifeBuoy, label: 'Ayuda y Soporte', onClick: () => navigate('/help') },
    { icon: Gavel, label: 'Términos y Condiciones', onClick: () => navigate('/terms') },
    { icon: Info, label: 'Acerca de Metro Muv', onClick: () => navigate('/about') },
  ];

  return (
    <div className="bg-gray-50 min-h-full flex flex-col pb-6">
      {/* Header */}
      <Header title="Más Opciones" />

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-4 space-y-4">
        <div className="flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <div key={index}>
              <ListItem
                icon={<item.icon size={24} />}
                title={item.label}
                onClick={item.onClick}
                highlight={item.highlight}
              />
              {/* Add spacing after highlight item to match design */}
              {item.highlight && <div className="h-2"></div>}
            </div>
          ))}
        </div>
      </main>

      {/* Logout Section */}
      <div className="px-4 py-4 bg-gray-50 border-t border-gray-200 mt-auto">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-4 min-h-14 justify-center rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <div className="text-metro-red flex items-center justify-center shrink-0 size-10">
            <LogOut size={24} />
          </div>
          <p className="text-metro-red text-base font-semibold leading-normal">Cerrar Sesión</p>
        </button>
      </div>
    </div>
  );
};

export default More;