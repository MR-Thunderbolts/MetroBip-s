import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  rightAction?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, rightAction }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 bg-white z-50 px-4 py-3 flex items-center shadow-sm">
      <button 
        onClick={() => navigate(-1)} 
        className="p-2 -ml-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors active:bg-gray-200"
        aria-label="Volver"
      >
        <ArrowLeft size={24} />
      </button>
      <h1 className="flex-1 text-center text-lg font-bold text-gray-900">{title}</h1>
      <div className="w-10 flex justify-end">
        {rightAction}
      </div>
    </header>
  );
};

export default Header;