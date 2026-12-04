interface SpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-3',
  lg: 'h-12 w-12 border-4',
};

export const Spinner = ({ label = 'Đang tải...', size = 'md' }: SpinnerProps) => (
  <div className="flex flex-col items-center justify-center gap-3 py-8">
    <div
      role="status"
      aria-label={label}
      className={`animate-spin rounded-full border-rose-600 border-t-transparent ${sizeClasses[size]}`}
    />
    {label && (
      <span className="text-sm text-slate-600 dark:text-slate-400">{label}</span>
    )}
  </div>
);
