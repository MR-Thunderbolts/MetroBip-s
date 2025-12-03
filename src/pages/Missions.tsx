import React, { useState } from 'react';
import Header from '../components/Header';
import { HeartHandshake, Landmark, Map, PartyPopper, Medal } from 'lucide-react';
import { Mission } from '../types';
import { useNavigate } from 'react-router-dom';
import Tabs from '../design-system/molecules/Tabs';
import Badge from '../design-system/atoms/Badge';

const missions: Mission[] = [
  {
    id: '1',
    title: 'Apoya al Talento Local',
    description: 'Dona a artistas callejeros en estaciones de metro dos veces o más esta semana.',
    points: 150,
    iconType: 'donate',
    actionLabel: 'Donar Ahora',
    status: 'Completed'
  },
  {
    id: '2',
    title: 'Explora la Cultura',
    description: 'Compra una entrada para la nueva exposición en el Museo de Bellas Artes.',
    points: 200,
    iconType: 'culture',
    actionLabel: 'Comprar Entrada',
    status: 'Completed'
  },
  {
    id: '3',
    title: 'Recorrido Histórico',
    description: 'Visita 3 estaciones de metro con arte o arquitectura histórica.',
    points: 100,
    iconType: 'history',
    actionLabel: 'Ver Mapa de Arte',
    progress: 'Progreso 1/3',
    status: 'Active'
  },
  {
    id: '4',
    title: 'Festival de Teatro Urbano',
    description: 'Asiste a un evento cultural o festival en un parque cercano a una estación.',
    points: 500,
    iconType: 'event',
    actionLabel: 'Ver Eventos',
    status: 'Active'
  },
  {
    id: '5',
    title: 'Maratón de Santiago',
    description: 'Participa en la maratón anual y llega a la meta usando el metro.',
    points: 300,
    iconType: 'event',
    actionLabel: 'Ver Detalles',
    status: 'History'
  },
  {
    id: '6',
    title: 'Día del Patrimonio',
    description: 'Visita 5 estaciones patrimoniales durante el fin de semana del patrimonio.',
    points: 400,
    iconType: 'history',
    actionLabel: 'Ver Recorrido',
    status: 'History'
  }
];

const Missions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Active');
  const navigate = useNavigate();

  const getIcon = (type: string) => {
    switch (type) {
      case 'donate': return <HeartHandshake size={32} />;
      case 'culture': return <Landmark size={32} />;
      case 'history': return <Map size={32} />;
      case 'event': return <PartyPopper size={32} />;
      default: return <Medal size={32} />;
    }
  };

  const filteredMissions = missions.filter(mission => mission.status === activeTab);

  const tabs = [
    { id: 'Active', label: 'Activas' },
    { id: 'Completed', label: 'Completadas' },
    { id: 'History', label: 'Historial' }
  ];

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header title="Misiones para Puntos Bip" />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <div className="p-4 space-y-4">
        {filteredMissions.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p>No hay misiones en esta categoría.</p>
          </div>
        ) : (
          filteredMissions.map((mission) => (
            <div key={mission.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-bold text-gray-900 leading-tight">{mission.title}</h3>
                    {mission.progress && (
                      <Badge variant="info" size="sm">
                        {mission.progress}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 leading-snug">{mission.description}</p>
                </div>

                <div className="flex items-center gap-1.5 text-metro-red">
                  <Medal size={18} />
                  <span className="text-sm font-bold">+{mission.points} Puntos Bip</span>
                </div>

                <button
                  onClick={() => {
                    if (mission.iconType === 'event') {
                      navigate('/points/success');
                    }
                  }}
                  className={`px-4 h-9 rounded-lg text-sm font-semibold w-fit transition-colors ${mission.progress
                    ? 'bg-red-50 text-metro-red hover:bg-red-100'
                    : 'bg-metro-red text-white hover:bg-red-700'
                    }`}
                >
                  {mission.actionLabel}
                </button>
              </div>

              <div className="shrink-0 w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center text-metro-red">
                {getIcon(mission.iconType)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default Missions;