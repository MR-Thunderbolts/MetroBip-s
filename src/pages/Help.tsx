import React, { useState } from 'react';
import Header from '../components/Header';
import { ChevronDown, MessageCircle, PhoneCall, HelpCircle, Search } from 'lucide-react';

const faqs = [
    { question: '¿Cómo canjeo mis puntos?', answer: 'Puedes canjear tus puntos en la sección "Billetera" seleccionando "Canjear Puntos". Allí verás el catálogo de recompensas disponibles.' },
    { question: '¿Cuándo vencen mis puntos?', answer: 'Tus puntos Bip tienen una vigencia de 12 meses desde el momento en que fueron acreditados.' },
    { question: '¿Cómo cargo mi tarjeta Bip!?', answer: 'Ve a la pantalla de Inicio, selecciona "Carga tu bip!", ingresa el número de tu tarjeta y selecciona el monto a cargar.' },
    { question: 'No recibí mis puntos de una misión', answer: 'Los puntos pueden tardar hasta 72 horas hábiles en acreditarse. Si pasó este tiempo, contáctanos a soporte.' },
];

const Help: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Header title="Ayuda y Soporte" />

      <div className="px-4 py-6 space-y-6">
        
        {/* Search Mock */}
        <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="Buscar ayuda..." 
                className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-metro-red/20"
            />
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 cursor-pointer hover:bg-gray-50">
                <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                    <MessageCircle size={24} />
                </div>
                <span className="font-bold text-gray-900 text-sm">Chat en vivo</span>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 cursor-pointer hover:bg-gray-50">
                <div className="bg-green-50 p-3 rounded-full text-green-600">
                    <PhoneCall size={24} />
                </div>
                <span className="font-bold text-gray-900 text-sm">Llámanos</span>
            </div>
        </div>

        {/* FAQs */}
        <div>
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <HelpCircle size={18} className="text-metro-red" /> 
                Preguntas Frecuentes
            </h3>
            <div className="space-y-3">
                {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <button 
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            className="w-full p-4 flex items-center justify-between text-left"
                        >
                            <span className="font-medium text-gray-900 text-sm pr-4">{faq.question}</span>
                            <ChevronDown size={20} className={`text-gray-400 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
                        </button>
                        {openIndex === idx && (
                            <div className="px-4 pb-4 pt-0">
                                <p className="text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-2">
                                    {faq.answer}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Help;