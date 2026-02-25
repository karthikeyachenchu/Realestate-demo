import React, { forwardRef } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface InputProps {
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, helperText, leftIcon, rightIcon, className = '', type = 'text', placeholder, value, onChange, onBlur, name, id, required, disabled, autoComplete }, ref) => {
    const hasError = !!error;
    const hasSuccess = !!success;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            name={name}
            id={id}
            required={required}
            disabled={disabled}
            autoComplete={autoComplete}
            className={`
              w-full bg-dark-secondary-100/50 
              border rounded-xl 
              px-4 py-3 
              text-gray-100 placeholder-gray-500
              focus:outline-none focus:ring-2
              transition-all duration-300
              ${leftIcon ? 'pl-12' : ''}
              ${rightIcon ? 'pr-12' : ''}
              ${hasError
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                : hasSuccess
                  ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20'
                  : 'border-dark-secondary-300/30 focus:border-dark-primary-400 focus:ring-dark-primary-400/20'
              }
              ${className}
            `}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              {rightIcon}
            </div>
          )}
          {hasError && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500">
              <AlertCircle className="w-5 h-5" />
            </div>
          )}
          {hasSuccess && !hasError && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500">
              <CheckCircle className="w-5 h-5" />
            </div>
          )}
        </div>
        {(error || success || helperText) && (
          <p className={`mt-2 text-sm ${hasError ? 'text-red-400' : hasSuccess ? 'text-green-400' : 'text-gray-400'
            }`}
          >
            {error || success || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
