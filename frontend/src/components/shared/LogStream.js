'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn, getStatusColor } from '@/lib/utils';
import { format } from 'date-fns';

export function LogStream({ logs, autoScroll = true }) {
  const scrollRef = useRef(null);
  
  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);
  
  return (
    <div className="h-full bg-gray-950 rounded-lg border border-gray-800 overflow-hidden">
      <div className="px-4 py-2 border-b border-gray-800 flex items-center justify-between">
        <div className="text-sm font-medium text-gray-400">Execution Logs</div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-gray-500">Live</span>
        </div>
      </div>
      
      <ScrollArea className="h-[calc(100%-48px)]" ref={scrollRef}>
        <div className="p-4 space-y-1 font-mono text-xs">
          {logs.length === 0 ? (
            <div className="text-gray-500 text-center py-8">No logs yet...</div>
          ) : (
            logs.map((log, i) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.02 }}
                className={cn(
                  'flex items-start gap-3 py-1 px-2 rounded hover:bg-gray-900/50 transition-colors',
                  log.level === 'error' && 'bg-red-500/10',
                  log.level === 'warn' && 'bg-yellow-500/10'
                )}
              >
                <span className="text-gray-600 whitespace-nowrap">
                  {format(log.timestamp, 'HH:mm:ss.SSS')}
                </span>
                <span className={cn('uppercase font-semibold w-12', getStatusColor(log.level))}>
                  {log.level}
                </span>
                <span className="text-gray-300 flex-1">{log.message}</span>
              </motion.div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
