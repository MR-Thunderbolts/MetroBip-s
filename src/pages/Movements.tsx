import React, { useState } from 'react';
import Header from '../components/Header';
import { Movement } from '../types';
import { Wallet, TrainFront, Award, Coffee, Star, ArrowRightLeft } from 'lucide-react';

const movements: Movement[] = [
    { id: '1', title: 'Carga Saldo', date: 'Hoy, 10:30 AM', amount: '+ $2.000', type: 'income', icon: 'account_balance_wallet' },
    { id: '2', title: 'Viaje L1', date: 'Hoy, 08:15 AM', amount: '- $720', type: 'expense', icon: 'directions_subway' },
    { id: '3', title: 'Premio Misión Cultural', date: 'Ayer, 18:00 PM', amount: '+ 200 pts', type: 'points_earned', icon: 'workspace_premium' },
    { id: '4', title: 'Canje Dunkin Donuts', date: '12 Ago', amount: '- 450 pts', type: 'points_spent', icon: 'coffee' },
    { id: '5', title: 'Viaje L4', date: '11 Ago', amount: '- $720', type: 'expense', icon: 'directions_subway' },
    { id: '6', title: 'Carga Saldo', date: '10 Ago', amount: '+ $5.000', type: 'income', icon: 'account_balance_wallet' },
    { id: '7', title: 'Viaje L6', date: '09 Ago', amount: '- $720', type: 'expense', icon: 'directions_subway' },
    { id: '8', title: 'Bono Bienvenida', date: '01 Ago', amount: '+ 100 pts', type: 'points_earned', icon: 'star' },
];

const Movements: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'money' | 'points'>('all');

  const filteredMovements = movements.filter(m => {
      if (filter === 'money') return m.type === 'income' || m.type === 'expense';
      if (filter === 'points') return m.type === 'points_earned' || m.type === 'points_spent';
      return true;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'account_balance_wallet': return <Wallet size={20} />;
      case 'directions_subway': return <TrainFront size={20} />;
      case 'workspace_premium': return <Award size={20} />;
      case 'coffee': return <Coffee size={20} />;
      case 'star': return <Star size={20} />;
      default: return <ArrowRightLeft size={20} />;
    }
  };

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header title="Movimientos" />
      
      {/* Tabs Filter */}
      <div className="bg-white sticky top-[57px] z-10 px-4 py-2 shadow-sm border-b border-gray-100 flex gap-2">
          <button 
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${filter === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Todo
          </button>
          <button 
            onClick={() => setFilter('money')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${filter === 'money' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Saldo Bip!
          </button>
          <button 
            onClick={() => setFilter('points')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${filter === 'points' ? 'bg-metro-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            Puntos
          </button>
      </div>

      <div className="flex flex-col gap-[1px] pt-2">
        {filteredMovements.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
                <p>No hay movimientos registrados en esta categoría.</p>
            </div>
        ) : (
            filteredMovements.map((mov) => {
                const isPositive = mov.type === 'income' || mov.type === 'points_earned';
                const isPoints = mov.type.includes('points');
                
                return (
                    <div key={mov.id} className="bg-white p-4 flex gap-4 items-center border-b border-gray-50 last:border-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            isPoints ? 'bg-yellow-50 text-yellow-600' : 
                            mov.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                            {getIcon(mov.icon)}
                        </div>
                        
                        <div className="flex-1">
                            <p className="font-bold text-gray-900 text-sm">{mov.title}</p>
                            <p className="text-xs text-gray-500">{mov.date}</p>
                        </div>

                        <div className="text-right">
                            <p className={`font-bold text-sm ${
                                isPoints ? 'text-yellow-600' : 
                                isPositive ? 'text-green-600' : 'text-gray-900'
                            }`}>
                                {mov.amount}
                            </p>
                            {isPoints && <p className="text-[10px] text-gray-400 font-medium">Rewards</p>}
                            {!isPoints && <p className="text-[10px] text-gray-400 font-medium">{isPositive ? 'Abono' : 'Cargo'}</p>}
                        </div>
                    </div>
                );
            })
        )}
      </div>
    </div>
  );
};

export default Movements;