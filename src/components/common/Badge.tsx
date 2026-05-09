import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success' | 'error' | 'new';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  const variants = {
    default: 'bg-secondary text-primary',
    accent: 'bg-accent text-white',
    success: 'bg-green-100 text-green-700',
    error: 'bg-red-100 text-red-700',
    new: 'bg-primary text-white',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 text-xs font-medium rounded-full',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
