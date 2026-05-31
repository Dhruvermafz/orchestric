'use client';

import { Card } from '@/components/ui/card';
import { useMonitoringStore } from '@/store/monitoring-store';
import { StatusIndicator } from '@/components/shared/StatusIndicator';

export default function WorkerTopologyPage() {
  const { workers } = useMonitoringStore();
  
  const regions = [...new Set(workers.map(w => w.region))];
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Worker Topology</h1>
        <p className="text-sm md:text-base text-gray-400">Visualize distributed worker architecture</p>
      </div>
      
      <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
        <div className="space-y-8">
          {regions.map(region => (
            <div key={region}>
              <h3 className="text-lg font-semibold text-white mb-4">{region}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {workers.filter(w => w.region === region).map(worker => (
                  <div key={worker.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">{worker.name}</span>
                      <StatusIndicator status={worker.status} showPulse />
                    </div>
                    <div className="text-xs text-gray-400">
                      {worker.ip} • {worker.activeJobs} jobs
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
