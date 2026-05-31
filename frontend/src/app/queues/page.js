'use client';

import { motion } from 'framer-motion';
import { useMonitoringStore } from '@/store/monitoring-store';
import { Card } from '@/components/ui/card';
import { formatNumber } from '@/lib/utils';
import { TrendingUp, TrendingDown, Clock, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function QueuesPage() {
  const { queues } = useMonitoringStore();
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Queue Monitoring</h1>
        <p className="text-sm md:text-base text-gray-400">Monitor job queues and throughput</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {queues.map((queue, i) => (
          <motion.div key={queue.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{queue.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded ${queue.status === 'normal' ? 'bg-green-500/10 text-green-400' : queue.status === 'congested' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-400'}`}>
                      {queue.status}
                    </span>
                    <span className="text-xs text-gray-500">{queue.throughput}/s throughput</span>
                  </div>
                </div>
                {queue.status === 'congested' && <AlertCircle className="w-5 h-5 text-orange-400" />}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Waiting</div>
                  <div className="text-xl font-bold text-yellow-400">{queue.waiting}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Active</div>
                  <div className="text-xl font-bold text-blue-400">{queue.active}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Completed</div>
                  <div className="text-xl font-bold text-green-400">{formatNumber(queue.completed)}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Failed</div>
                  <div className="text-xl font-bold text-red-400">{queue.failed}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-800">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Avg Processing Time</span>
                  <span className="text-white font-medium">{queue.avgProcessingTime}ms</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
