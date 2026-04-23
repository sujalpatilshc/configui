import type { ReactNode } from 'react';

interface SectionCardProps {
  number: number;
  title: string;
  description?: string;
  children: ReactNode;
  badge?: ReactNode;
}

export function SectionCard({ number, title, description, children, badge }: SectionCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
      <div className="flex items-center gap-3 px-5 py-3.5 bg-gray-50 border-b border-gray-200">
        <span className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center font-semibold shrink-0">
          {number}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
        </div>
        {badge}
      </div>
      <div className="px-5 py-4">
        {children}
      </div>
    </div>
  );
}
