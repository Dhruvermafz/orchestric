'use client';

import { motion } from 'framer-motion';
import { cn, getStatusColor, getStatusBgColor } from '@/lib/utils';

export function StatusIndicator({ 
  status, 
  label, 
  size = 'md',
  showPulse = false 
}) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };
  
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <motion.div
          className={cn(
            'rounded-full',
            sizeClasses[size],
            getStatusBgColor(status)
          )}
          animate={showPulse ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        {showPulse && (
          <div className={cn(
            'absolute inset-0 rounded-full animate-ping',
            getStatusBgColor(status)
          )} />
        )}
      </div>
      {label && (
        <span className={cn('text-sm font-medium', getStatusColor(status))}>
          {label}
        </span>
      )}
    </div>
  );
}
