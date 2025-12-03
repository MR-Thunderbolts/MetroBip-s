import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ListItemProps {
    icon?: React.ReactNode;
    title: string;
    subtitle?: string;
    rightElement?: React.ReactNode;
    onClick?: () => void;
    highlight?: boolean;
    className?: string;
    showChevron?: boolean;
}

const ListItem: React.FC<ListItemProps> = ({
    icon,
    title,
    subtitle,
    rightElement,
    onClick,
    highlight = false,
    className = '',
    showChevron = true
}) => {
    return (
        <div
            onClick={onClick}
            className={`
        flex items-center gap-4 px-4 min-h-14 justify-between rounded-xl transition-colors
        ${onClick ? 'cursor-pointer' : ''}
        ${highlight
                    ? 'bg-metro-red/10 ring-2 ring-metro-red/30'
                    : 'bg-white hover:bg-gray-100 shadow-sm border border-gray-100/50'
                }
        ${className}
      `}
        >
            <div className="flex items-center gap-4 flex-1 overflow-hidden">
                {icon && (
                    <div className={`
            flex items-center justify-center rounded-lg shrink-0 size-10
            ${highlight ? 'bg-metro-red/20 text-metro-red' : 'bg-gray-100 text-gray-900'}
          `}>
                        {icon}
                    </div>
                )}
                <div className="flex flex-col">
                    <p className={`text-base leading-normal truncate ${highlight ? 'text-metro-red font-semibold' : 'text-gray-900 font-normal'}`}>
                        {title}
                    </p>
                    {subtitle && (
                        <p className="text-sm text-gray-500 truncate">{subtitle}</p>
                    )}
                </div>
            </div>

            <div className="shrink-0 flex items-center gap-2">
                {rightElement}
                {showChevron && (
                    <div className={`${highlight ? 'text-metro-red' : 'text-gray-400'} flex size-7 items-center justify-center`}>
                        <ChevronRight size={24} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListItem;
