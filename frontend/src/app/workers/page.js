'use client';

import { motion } from 'framer-motion';
import { useMonitoringStore } from '@/store/monitoring-store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { formatUptime } from '@/lib/utils';
import { RotateCcw, Plus, LayoutGrid, List, TrendingUp, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export default function WorkersPage() {
  const { workers } = useMonitoringStore();
  const [viewMode, setViewMode] = useState('grid');
  
  const healthyWorkers = workers.filter(w => w.status === 'healthy').length;
  const totalJobs = workers.reduce((sum, w) => sum + w.activeJobs, 0);
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Workers</h1>
          <p className="text-sm md:text-base text-gray-400">Monitor distributed worker nodes</p>
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 p-1 bg-gray-900 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-800 text-white' : 'text-gray-500'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-800 text-white' : 'text-gray-500'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Worker
          </Button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Workers</div>
          <div className="text-2xl md:text-3xl font-bold text-white">{workers.length}</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Healthy</div>
          <div className="text-2xl md:text-3xl font-bold text-green-400">{healthyWorkers}</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Active Jobs</div>
          <div className="text-2xl md:text-3xl font-bold text-white">{totalJobs}</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Degraded</div>
          <div className="text-2xl md:text-3xl font-bold text-orange-400">
            {workers.filter(w => w.status === 'degraded').length}
          </div>
        </Card>
      </div>
      
      {/* Workers Grid/List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6' : 'space-y-4'}>
        {workers.map((worker, i) => (
          <motion.div
            key={worker.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-white">{worker.name}</h3>
                    <StatusIndicator status={worker.status} showPulse={worker.status === 'healthy'} />
                  </div>
                  <div className="text-sm text-gray-500">{worker.region}</div>
                </div>
                <Button variant="ghost" size="sm">
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">CPU Usage</span>
                    <span className="text-white font-medium">{worker.cpuUsage.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all"
                      style={{ width: `${worker.cpuUsage}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Memory Usage</span>
                    <span className="text-white font-medium">{worker.memoryUsage.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                      style={{ width: `${worker.memoryUsage}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-3 border-t border-gray-800">
                  <div>
                    <div className="text-xs text-gray-500">Active Jobs</div>
                    <div className="text-lg font-bold text-white">{worker.activeJobs}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Uptime</div>
                    <div className="text-lg font-bold text-white">{formatUptime(worker.uptime)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Version</div>
                    <div className="text-lg font-bold text-white">{worker.version}</div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
