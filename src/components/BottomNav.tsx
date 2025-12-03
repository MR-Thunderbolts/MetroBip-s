import React from 'react';
import { Home, Wallet, QrCode, ArrowRightLeft, Menu } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NavItemProps {
  icon: any;
  label: string;
  path: string;
  isActive: boolean;
  onClick: (path: string) => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, path, isActive, onClick }) => {
  return (
    <button
      onClick={() => onClick(path)}
      className="flex flex-col items-center justify-center w-1/5 pt-3 pb-2 relative group"
    >
      <div className="relative z-10">
        <Icon
          size={24}
          className={`transition-colors duration-200 ${isActive ? "text-gray-900" : "text-gray-400 group-hover:text-gray-600"}`}
          strokeWidth={isActive ? 2.5 : 2}
        />
      </div>
      <span className={`text-[10px] font-medium transition-colors duration-200 mt-1 relative z-10 ${isActive ? "text-gray-900" : "text-gray-400 group-hover:text-gray-600"}`}>
        {label}
      </span>
      {isActive && (
        <motion.div
          layoutId="activeTabIndicator"
          className="absolute bottom-0 w-12 h-1 bg-metro-red rounded-t-full"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </button>
  );
};

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPathActive = (path: string) => location.pathname === path;

  return (
    <div className="bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] z-50 shrink-0 relative">
      <div className="flex justify-between items-end h-[80px] pb-2 px-2">
        <NavItem
          icon={Home}
          label="Inicio"
          path="/"
          isActive={isPathActive('/')}
          onClick={navigate}
        />
        <NavItem
          icon={Wallet}
          label="Billetera"
          path="/wallet"
          isActive={isPathActive('/wallet')}
          onClick={navigate}
        />

        {/* Central QR Button - Floating Diamond */}
        <div className="w-1/5 flex flex-col items-center justify-end relative h-full z-20">
          <motion.button
            className="absolute -top-6 group focus:outline-none"
            onClick={() => navigate('/')} // Assuming QR action
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <div className="w-14 h-14 bg-metro-red rounded-2xl transform rotate-45 flex items-center justify-center shadow-lg border-4 border-gray-50 group-active:scale-95 transition-transform duration-200">
              <QrCode size={28} className="text-white transform -rotate-45" />
            </div>
          </motion.button>
          <span className="text-[10px] font-medium text-gray-900 mb-[10px] mt-8">Pasaje</span>
        </div>

        <NavItem
          icon={ArrowRightLeft}
          label="Movimientos"
          path="/history"
          isActive={isPathActive('/history')}
          onClick={navigate}
        />
        <NavItem
          icon={Menu}
          label="Más"
          path="/more"
          isActive={isPathActive('/more')}
          onClick={navigate}
        />
      </div>
    </div>
  );
};

export default BottomNav;