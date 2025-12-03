import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    containerClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
    label,
    error,
    leftIcon,
    rightIcon,
    className = '',
    containerClassName = '',
    id,
    ...props
}, ref) => {
    const inputId = id || props.name;

    return (
        <div className={`w-full ${containerClassName}`}>
            {label && (
                <label htmlFor={inputId} className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">
                    {label}
                </label>
            )}
            <div className="relative">
                {leftIcon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        {leftIcon}
                    </div>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={`
            w-full bg-gray-50 border-0 text-gray-900 text-sm rounded-xl 
            focus:bg-white focus:border-metro-red focus:outline-none transition-all duration-200
            placeholder:text-gray-400
            ${leftIcon ? 'pl-11' : 'pl-4'}
            ${rightIcon ? 'pr-11' : 'pr-4'}
            ${props.disabled ? 'opacity-60 cursor-not-allowed' : ''}
            ${error ? 'border-red-500 bg-red-50 focus:border-red-500' : ''}
            py-3.5
            ${className}
          `}
                    {...props}
                />
                {rightIcon && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {rightIcon}
                    </div>
                )}
            </div>
            {error && (
                <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium animate-in slide-in-from-top-1">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
