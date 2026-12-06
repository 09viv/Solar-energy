import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'outlineLight';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-green text-white hover:bg-brand-green-dark shadow-sm hover:shadow-md focus-visible:ring-brand-green',
  secondary:
    'bg-brand-yellow text-brand-dark hover:bg-brand-yellow-hover shadow-sm hover:shadow-md font-semibold focus-visible:ring-brand-yellow',
  outline:
    'border-2 border-brand-green text-brand-green bg-transparent hover:bg-brand-green hover:text-white focus-visible:ring-brand-green',
  outlineLight:
    'border-2 border-white/80 text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-brand-dark focus-visible:ring-white',
  ghost:
    'text-brand-text bg-transparent hover:bg-brand-green-light hover:text-brand-green focus-visible:ring-brand-green',
  dark:
    'bg-brand-dark text-white hover:bg-brand-green-dark shadow-sm focus-visible:ring-brand-dark',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm sm:text-base rounded-xl',
  lg: 'px-7 py-3.5 text-base rounded-xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
