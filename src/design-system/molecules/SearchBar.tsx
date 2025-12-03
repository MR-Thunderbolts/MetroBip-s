import React from 'react';
import { Search } from 'lucide-react';
import Input from '../atoms/Input';

interface SearchBarProps {
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    inputClassName?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
    placeholder = "Buscar...",
    value,
    onChange,
    className = '',
    inputClassName = ''
}) => {
    return (
        <Input
            leftIcon={<Search size={20} className="text-metro-red" />}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`bg-white border-gray-100 shadow-sm focus:bg-white ${inputClassName}`}
            containerClassName={`w-full ${className}`}
        />
    );
};

export default SearchBar;
