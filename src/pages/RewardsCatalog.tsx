import React, { useState } from 'react';
import Header from '../components/Header';
import { Search, Tag, Ticket, Coffee, ShoppingBag, ChevronRight, Train, Film, DollarSign, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Reward } from '../types';

const rewardsData: Reward[] = [
    {
        id: 'r1',
        title: 'Pasaje Gratis Metro',
        description: 'Canjea un viaje completo en hora valle o baja.',
        cost: 720,
        category: 'Transporte',
        partnerName: 'Metro de Santiago',
        image: 'train'
    },
    {
        id: 'r2',
        title: 'Combo Café + Muffin',
        description: 'Válido en todas las sucursales de Dunkin en estaciones.',
        cost: 450,
        category: 'Comida',
        partnerName: 'Dunkin Donuts',
        image: 'coffee'
    },
    {
        id: 'r3',
        title: '2x1 CinePlanet',
        description: 'Entrada válida para películas 2D de Lunes a Miércoles.',
        cost: 300,
        category: 'Entretenimiento',
        partnerName: 'CinePlanet',
        image: 'movie'
    },
    {
        id: 'r4',
        title: '$1.000 de Descuento',
        description: 'En tu próxima recarga sobre $5.000.',
        cost: 800,
        category: 'Transporte',
        partnerName: 'Billetera Metro',
        image: 'money'
    },
    {
        id: 'r5',
        title: 'Entrada Museo Histórico',
        description: 'Acceso liberado a la exposición temporal.',
        cost: 200,
        category: 'Entretenimiento',
        partnerName: 'Museo Histórico Nacional',
        image: 'museum'
    }
];

const RewardsCatalog: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('Todos');

  const categories = [
    { name: 'Todos', icon: Tag },
    { name: 'Transporte', icon: Ticket },
    { name: 'Comida', icon: Coffee },
    { name: 'Entretenimiento', icon: ShoppingBag },
  ];

  const filteredRewards = filter === 'Todos' 
    ? rewardsData 
    : rewardsData.filter(r => r.category === filter);

  const getIconBg = (imgType: string) => {
      switch(imgType) {
          case 'train': return 'bg-metro-red';
          case 'coffee': return 'bg-orange-500';
          case 'movie': return 'bg-blue-600';
          case 'money': return 'bg-green-600';
          default: return 'bg-purple-600';
      }
  };

  const getRewardIcon = (imgType: string) => {
      switch(imgType) {
          case 'train': return <Train size={40} />;
          case 'coffee': return <Coffee size={40} />;
          case 'movie': return <Film size={40} />;
          case 'money': return <DollarSign size={40} />;
          default: return <Landmark size={40} />;
      }
  }

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header title="Tienda de Puntos" />
      
      {/* Points Summary Header */}
      <div className="bg-white p-4 shadow-sm sticky top-[57px] z-20">
        <div className="flex justify-between items-center bg-gray-900 rounded-xl p-3 px-4 text-white">
            <span className="text-sm font-medium text-gray-300">Tus Puntos:</span>
            <span className="font-bold text-xl text-yellow-400">1.250 pts</span>
        </div>
        
        {/* Categories */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
                <button 
                    key={cat.name}
                    onClick={() => setFilter(cat.name)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                        filter === cat.name 
                        ? 'bg-metro-red text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    <cat.icon size={14} />
                    {cat.name}
                </button>
            ))}
        </div>
      </div>

      {/* Rewards List */}
      <div className="p-4 grid grid-cols-1 gap-4">
        {filteredRewards.map((reward) => (
            <div 
                key={reward.id} 
                onClick={() => navigate(`/rewards/${reward.id}`)}
                className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex gap-4 cursor-pointer hover:shadow-md transition active:scale-[0.99]"
            >
                {/* Image Placeholder */}
                <div className={`w-24 h-24 ${getIconBg(reward.image || '')} rounded-lg shrink-0 flex items-center justify-center text-white`}>
                     {getRewardIcon(reward.image || '')}
                </div>

                <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase mb-0.5">{reward.partnerName}</p>
                        <h3 className="font-bold text-gray-900 leading-tight">{reward.title}</h3>
                    </div>
                    
                    <div className="flex items-end justify-between mt-2">
                        <div className="flex flex-col">
                             <span className="text-[10px] text-gray-500">Costo</span>
                             <span className="text-metro-red font-black text-lg">{reward.cost} <span className="text-xs font-bold">pts</span></span>
                        </div>
                        <div className="bg-gray-100 p-1.5 rounded-full text-gray-400">
                            <ChevronRight size={18} />
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default RewardsCatalog;