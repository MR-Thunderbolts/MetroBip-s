import React, { useState, useRef, useEffect } from 'react';
import { Bell, UserCircle, Plus, Ticket, Download, RefreshCw, HandCoins, ArrowRight, EyeOff, CreditCard, Bus, CarTaxiFront, Car, Plane, TrainFront } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../design-system/atoms/Card';
import SearchBar from '../design-system/molecules/SearchBar';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const [activeSlide, setActiveSlide] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = () => {
        if (scrollRef.current) {
            const scrollPosition = scrollRef.current.scrollLeft;
            const cardWidth = scrollRef.current.offsetWidth;
            const newActiveSlide = Math.round(scrollPosition / cardWidth);
            setActiveSlide(newActiveSlide);
        }
    };

    return (
        <div className="pb-32 bg-gray-50 min-h-screen font-sans relative overflow-x-hidden">

            {/* Top Decorative Shapes */}
            <div className="absolute top-0 left-0 w-full h-64 pointer-events-none z-0 overflow-hidden">
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-metro-red/5 rounded-full blur-3xl"></div>
                <div className="absolute top-0 left-0 w-full h-full">
                    <svg viewBox="0 0 400 200" className="w-full h-full opacity-100" preserveAspectRatio="none">
                        <path d="M0 0 H400 V60 Q250 120 0 40 Z" fill="none" stroke="#EA2A33" strokeWidth="2" className="opacity-10" />
                        <path d="M-50 -20 Q100 80 250 20 T450 40" fill="none" stroke="#EA2A33" strokeWidth="25" strokeLinecap="round" className="opacity-90" />
                        <path d="M-20 -10 Q120 90 280 30" fill="none" stroke="#EA2A33" strokeWidth="12" strokeLinecap="round" className="opacity-100" />
                    </svg>
                </div>
            </div>

            {/* Header */}
            <div className="px-5 pt-6 pb-2 flex flex-col bg-transparent relative z-10">
                <div className="flex justify-end mb-4">
                    <span className="text-metro-red font-bold tracking-widest text-sm">METRO<span className="font-light text-gray-800">muv</span></span>
                </div>

                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                        Hola amaro <span className="text-2xl">👋</span>
                    </h1>
                    <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center relative cursor-pointer hover:bg-gray-50" onClick={() => navigate('/notifications')}>
                            <Bell size={24} className="text-gray-700" strokeWidth={1.5} />
                            <div className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-metro-red rounded-full border border-white"></div>
                        </div>
                        <div
                            className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center cursor-pointer hover:bg-gray-50"
                            onClick={() => navigate('/profile')}
                        >
                            <UserCircle size={24} className="text-gray-700" strokeWidth={1.5} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-5 relative z-10 mt-4">

                {/* Swipable Carousel Container */}
                <div className="relative">
                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2"
                    >

                        {/* Card 1: Planifica tu Viaje */}
                        <div className="min-w-full shrink-0 snap-center bg-metro-red rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden h-[200px] flex flex-col justify-center">
                            <h2 className="text-lg font-bold mb-4">Planifica tu Viaje</h2>
                            <SearchBar
                                placeholder="¿Cuál es tu destino?"
                                className="border-none cursor-pointer transition-colors py-3"
                                inputClassName="!rounded-full pl-11"
                            />
                        </div>

                        {/* Card 2: Promo Misiones */}
                        <div className="min-w-full shrink-0 snap-center bg-metro-red rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-center items-center text-center h-[200px]">
                            {/* Decorative background elements for the second card */}
                            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-xl -translate-x-10 -translate-y-10"></div>
                            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-xl translate-x-10 translate-y-10"></div>

                            <h2 className="text-lg font-bold mb-5 relative z-10">Comienza a moverte con Metro</h2>
                            <button
                                onClick={() => navigate('/missions')}
                                className="bg-white/20 border border-white/30 text-white rounded-full px-8 py-3 text-sm font-bold w-full hover:bg-white/30 transition-colors backdrop-blur-sm relative z-10 mb-4"
                            >
                                Ver Misiones Activas
                            </button>
                        </div>

                    </div>

                    {/* Stationary Swipe Indicator */}
                    <div className="flex justify-center gap-1.5 absolute bottom-5 left-0 right-0 pointer-events-none">
                        {[0, 1].map((index) => (
                            <motion.div
                                key={index}
                                className={`h-2 rounded-full ${activeSlide === index ? 'bg-white' : 'bg-white/40'}`}
                                animate={{
                                    width: activeSlide === index ? 24 : 8,
                                    opacity: activeSlide === index ? 1 : 0.4
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            />
                        ))}
                    </div>
                </div>

                {/* Saldo Section */}
                <Card className="rounded-[2rem] relative" padding="md">
                    {/* Floating "Tu Billetera" Badge */}
                    <button
                        onClick={() => navigate('/wallet')}
                        className="bg-metro-red text-white px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-md absolute top-4 right-4 hover:bg-red-700 transition-colors z-20"
                    >
                        Tu Billetera <CreditCard size={16} className="text-yellow-300" />
                    </button>

                    <div className="flex justify-between items-start mb-6 pt-2">
                        <div>
                            <p className="text-gray-500 font-medium text-sm">Saldo</p>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-4xl font-extrabold text-gray-900">$0</span>
                                <EyeOff size={20} className="text-gray-300 cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    {/* Actions Grid */}
                    <div className="grid grid-cols-4 gap-2">
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <Download size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700">Abona</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <RefreshCw size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700">Transfiere</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-metro-red font-bold text-xs group-hover:bg-gray-100 transition-colors">
                                Muv
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700">Mi Tarjeta</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-full bg-metro-red flex items-center justify-center text-white shadow-md shadow-red-200 group-active:scale-95 transition-transform">
                                <Plus size={24} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700">Ver más</span>
                        </div>
                    </div>
                </Card>

                {/* Tu centro bip! Section */}
                <Card className="rounded-[2rem] relative" padding="md">
                    {/* Title Label Badge */}
                    <div className="absolute top-4 right-4 bg-metro-red text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md flex items-center gap-2 z-20">
                        Tu centro bip! <div className="bg-white/20 p-0.5 rounded"><TrainFront size={14} /></div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mt-8 pt-2">
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 relative group-hover:bg-gray-100 transition-colors">
                                <HandCoins size={24} strokeWidth={1.5} />
                                <ArrowRight size={12} className="absolute top-3 right-3 text-metro-red transform rotate-90" strokeWidth={3} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Carga tu bip!</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 relative group-hover:bg-gray-100 transition-colors">
                                <div className="border-2 border-gray-600 rounded w-7 h-5 flex items-center justify-center text-[7px] font-bold">bip!</div>
                                <Plus size={12} className="absolute top-2 right-2 text-metro-red" strokeWidth={3} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Inscribe tu tarjeta bip!</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <Ticket size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Ticket de viaje</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-full bg-metro-red flex items-center justify-center text-white shadow-md shadow-red-200 group-active:scale-95 transition-transform">
                                <Plus size={24} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700">Ver más</span>
                        </div>
                    </div>
                </Card>

                {/* Elige cómo viajar Section */}
                <Card className="rounded-[2rem] relative" padding="md">
                    {/* Title Label Badge */}
                    <div className="absolute top-4 right-4 bg-metro-red text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md flex items-center gap-2 z-20">
                        Elige cómo viajar <div className="bg-white/20 p-0.5 rounded"><Bus size={14} /></div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mt-8 pt-2">
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <Bus size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Bus Interurbano</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <CarTaxiFront size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Colectivo</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <Car size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight">Clipp</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-100 transition-colors">
                                <Plane size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-semibold text-center text-gray-700 leading-tight truncate w-full">Centropuerto</span>
                        </div>
                    </div>
                </Card>

            </div>
        </div>
    );
};

export default Home;