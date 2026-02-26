import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, helperText, placeholder, className = '', onChange, ...props }, ref) => {
    const hasError = !!error;

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange?.(e.target.value);
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-navy-900 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={`
              w-full bg-white
              border rounded-lg
              px-4 py-3 pr-10
              text-navy-900
              appearance-none
              cursor-pointer
              focus:outline-none focus:ring-2
              transition-all duration-200
              ${hasError
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-stone-200 focus:border-navy-400 focus:ring-navy-400/20'
              }
              ${className}
            `}
            onChange={handleChange}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-stone-400">
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
        {(error || helperText) && (
          <p className={`mt-2 text-sm ${hasError ? 'text-red-500' : 'text-stone-500'}`}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
