import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import { Bell, Moon, Shield, Lock, Smartphone, Mail, ChevronRight } from 'lucide-react';

const Toggle = React.memo(({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
    <button
        onClick={onToggle}
        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 ${active ? 'bg-metro-red' : 'bg-gray-300'
            }`}
    >
        <motion.span
            className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg"
            animate={{
                x: active ? 28 : 4,
            }}
            transition={{
                type: "spring",
                stiffness: 700,
                damping: 40,
                mass: 0.8
            }}
        />
    </button>
));

const Settings: React.FC = () => {
    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            <Header title="Configuración" />

            <div className="px-4 py-6 space-y-6">

                {/* Notifications */}
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">Notificaciones</h3>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 flex items-center justify-between border-b border-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-red-50 p-2 rounded-lg text-metro-red"><Bell size={20} /></div>
                                <span className="font-medium text-gray-900">Notificaciones Push</span>
                            </div>
                            <Toggle active={pushEnabled} onToggle={() => setPushEnabled(!pushEnabled)} />
                        </div>
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Mail size={20} /></div>
                                <span className="font-medium text-gray-900">Correos Promocionales</span>
                            </div>
                            <Toggle active={emailEnabled} onToggle={() => setEmailEnabled(!emailEnabled)} />
                        </div>
                    </div>
                </div>

                {/* General */}
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">General</h3>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 flex items-center justify-between border-b border-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-gray-100 p-2 rounded-lg text-gray-600"><Moon size={20} /></div>
                                <span className="font-medium text-gray-900">Modo Oscuro</span>
                            </div>
                            <Toggle active={darkMode} onToggle={() => setDarkMode(!darkMode)} />
                        </div>
                        <div className="p-4 flex items-center justify-between border-b border-gray-50 cursor-pointer hover:bg-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-50 p-2 rounded-lg text-green-600"><Shield size={20} /></div>
                                <span className="font-medium text-gray-900">Seguridad y Privacidad</span>
                            </div>
                            <ChevronRight size={20} className="text-gray-400" />
                        </div>
                        <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><Lock size={20} /></div>
                                <span className="font-medium text-gray-900">Cambiar Contraseña</span>
                            </div>
                            <ChevronRight size={20} className="text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Device Info */}
                <div className="text-center pt-4">
                    <div className="inline-flex items-center gap-2 text-gray-400 text-xs">
                        <Smartphone size={14} />
                        <span>iPhone 13 Pro • iOS 17.2</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Settings;