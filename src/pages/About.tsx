import React from 'react';
import Header from '../components/Header';
import { ChevronRight, TrainFront } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Header title="Acerca de" />

      <div className="flex flex-col items-center justify-center pt-16 px-6 text-center">
         <div className="w-24 h-24 bg-metro-red rounded-3xl flex items-center justify-center shadow-lg shadow-red-200 mb-6 transform rotate-3">
             <TrainFront size={48} className="text-white" />
         </div>

         <h1 className="text-2xl font-black text-gray-900 mb-2">Metro Muv</h1>
         <p className="text-gray-500 font-medium mb-8">Versión 1.0.4 (Build 204)</p>

         <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-left">
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Sitio Web</span>
                <span className="text-sm text-blue-600 font-bold">www.metro.cl</span>
            </div>
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Desarrollador</span>
                <span className="text-sm text-gray-500">Metro S.A.</span>
            </div>
            <div className="p-4 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Licencias</span>
                <ChevronRight size={20} className="text-gray-400" />
            </div>
         </div>

         <p className="mt-12 text-xs text-gray-400">
             © 2024 Metro de Santiago. Todos los derechos reservados.
         </p>
      </div>
    </div>
  );
};

export default About;