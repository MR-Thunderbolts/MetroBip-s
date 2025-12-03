import React from 'react';
import Header from '../components/Header';
import { DollarSign, CheckCircle2, AlertTriangle, Megaphone, TrainFront } from 'lucide-react';
import { Notification } from '../types';
import { motion } from 'framer-motion';
import Tabs from '../design-system/molecules/Tabs';

const notifications: Notification[] = [
  {
    id: '1',
    title: 'Bips Recibidos',
    description: 'Recibiste 500 Bips por tu actividad reciente.',
    time: 'hace 5m',
    type: 'success',
    isUnread: true
  },
  {
    id: '2',
    title: 'Pago Confirmado',
    description: 'Tu compra del pase semanal por $25.00 fue exitosa.',
    time: 'hace 1h',
    type: 'info',
    isUnread: true
  },
  {
    id: '3',
    title: 'Alerta de Servicio: Línea Roja',
    description: 'Se esperan demoras menores por mantenimiento de vías.',
    time: 'hace 3h',
    type: 'alert',
    isUnread: false
  },
  {
    id: '4',
    title: '¡Especial de Fin de Semana!',
    description: 'Obtén 15% de descuento en todos los pases de fin de semana.',
    time: 'Ayer',
    type: 'promo',
    isUnread: false
  },
  {
    id: '5',
    title: 'Pago Confirmado',
    description: 'La recarga de tu billetera de $50.00 fue exitosa.',
    time: 'hace 2d',
    type: 'info',
    isUnread: false
  },
  {
    id: '6',
    title: 'Recordatorio: Cambio de Tarifa',
    description: 'Los nuevos precios de tarifas entrarán en vigor el próximo lunes.',
    time: 'hace 3d',
    type: 'promo',
    isUnread: false
  }
];

const Notifications: React.FC = () => {
  const [activeFilter, setActiveFilter] = React.useState('Todas');

  const getIcon = (type: string, id: string) => {
    // Hardcoded mapping to match screenshot visuals closer than generic types
    if (id === '6') return <TrainFront size={24} className="text-metro-red" />;

    switch (type) {
      case 'success': return <DollarSign size={24} className="text-green-600" />;
      case 'info': return <CheckCircle2 size={24} className="text-blue-600" />;
      case 'alert': return <AlertTriangle size={24} className="text-yellow-600" />;
      case 'promo': return <Megaphone size={24} className="text-metro-red" />;
      default: return <CheckCircle2 size={24} />;
    }
  };

  const getBgColor = (type: string, id: string) => {
    if (id === '6') return 'bg-red-50';
    switch (type) {
      case 'success': return 'bg-green-50';
      case 'info': return 'bg-blue-50';
      case 'alert': return 'bg-yellow-50';
      case 'promo': return 'bg-red-50';
      default: return 'bg-gray-100';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'Todas') return true;
    if (activeFilter === 'Alertas') return n.type === 'alert';
    if (activeFilter === 'Pagos') return n.type === 'success' || n.type === 'info';
    if (activeFilter === 'Promociones') return n.type === 'promo';
    return true;
  });

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header
        title="Notificaciones"
        rightAction={<button className="text-metro-red text-xs font-bold">Marcar todo como leído</button>}
      />

      {/* Filters */}
      <Tabs
        tabs={[
          { id: 'Todas', label: 'Todas' },
          { id: 'Alertas', label: 'Alertas' },
          { id: 'Pagos', label: 'Pagos' },
          { id: 'Promociones', label: 'Promociones' }
        ]}
        activeTab={activeFilter}
        onChange={setActiveFilter}
      />

      <div className="flex flex-col gap-[1px] pt-2">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            No tienes notificaciones en esta categoría.
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div key={notif.id} className={`${notif.isUnread ? 'bg-white' : 'bg-gray-50'} p-4 flex gap-4`}>
              <div className="relative">
                {notif.isUnread && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-metro-red rounded-full border-2 border-white z-10"></div>
                )}
                <div className={`w-12 h-12 rounded-xl ${getBgColor(notif.type, notif.id)} flex items-center justify-center shrink-0`}>
                  {getIcon(notif.type, notif.id)}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="text-gray-900 font-bold text-[15px] truncate pr-2">{notif.title}</h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{notif.time}</span>
                </div>
                <p className="text-sm text-gray-600 leading-snug">{notif.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;