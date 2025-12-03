import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
    children,
    className = '',
    onClick,
    padding = 'md'
}) => {
    const paddings = {
        none: '',
        sm: 'p-3',
        md: 'p-5',
        lg: 'p-6'
    };

    return (
        <div
            onClick={onClick}
            className={`
        bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100
        ${paddings[padding]}
        ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow duration-200' : ''}
        ${className}
      `}
        >
            {children}
        </div>
    );
};

export default Card;
