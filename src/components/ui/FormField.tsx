import type { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
  hint?: string;
}

export function FormField({ label, required, className = '', hint, children }: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
    </div>
  );
}
