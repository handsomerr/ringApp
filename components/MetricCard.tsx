import React from 'react';
import { ChevronRight } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value?: string | number;
  subValue?: string;
  children?: React.ReactNode;
  className?: string;
  hasArrow?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  subValue,
  children,
  className = "",
  hasArrow = true
}) => {
  return (
    <div className={`bg-[#1c1c1e] rounded-2xl p-4 ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-medium text-base">{title}</span>
        <div className="flex items-center space-x-2">
          {value !== undefined && (
             <span className="text-zinc-500 text-sm">{subValue || '暂无记录'}</span>
          )}
          {hasArrow && <ChevronRight className="w-4 h-4 text-zinc-600" />}
        </div>
      </div>
      {children}
    </div>
  );
};