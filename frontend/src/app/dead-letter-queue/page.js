'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { RotateCcw, Trash2 } from 'lucide-react';

const failedJobs = Array.from({ length: 10 }, (_, i) => ({
  id: `dlq_${i}`,
  workflow: 'Payment Processing Pipeline',
  error: 'Connection timeout to payment gateway',
  attempts: Math.floor(Math.random() * 5) + 1,
  lastAttempt: new Date(Date.now() - i * 3600000),
}));

export default function DeadLetterQueuePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Dead Letter Queue</h1>
          <p className="text-sm md:text-base text-gray-400">Manage failed job executions</p>
        </div>
        <Button variant="outline">Retry All</Button>
      </div>
      
      <div className="space-y-4">
        {failedJobs.map(job => (
          <Card key={job.id} className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{job.workflow}</h3>
                  <StatusIndicator status="failed" label="failed" />
                </div>
                <p className="text-sm text-red-400 mb-2">{job.error}</p>
                <div className="text-xs text-gray-500">
                  {job.attempts} attempts • Last attempt {job.lastAttempt.toLocaleTimeString()}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><RotateCcw className="w-4 h-4 mr-2" />Retry</Button>
                <Button variant="outline" size="sm"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
