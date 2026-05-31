'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function MetricCard({
  label,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'text-blue-400',
  trend,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <motion.div
            key={value}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold text-white"
          >
            {value}
          </motion.div>
          {change && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  'text-sm font-medium',
                  changeType === 'positive' && 'text-green-400',
                  changeType === 'negative' && 'text-red-400',
                  changeType === 'neutral' && 'text-gray-400'
                )}
              >
                {change}
              </span>
              <span className="text-xs text-gray-500">vs last hour</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-lg bg-gray-800/50 group-hover:bg-gray-800 transition-colors', iconColor)}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      {/* Mini trend line */}
      {trend && (
        <div className="h-12 flex items-end gap-1">
          {trend.map((value, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${value}%` }}
              transition={{ delay: i * 0.05 }}
              className="flex-1 bg-blue-500/30 rounded-t"
            />
          ))}
        </div>
      )}
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
    </motion.div>
  );
}
