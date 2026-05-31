'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { formatTimestamp, formatDuration } from '@/lib/utils';
import { Play, CheckCircle2, XCircle, Clock, Filter, Search } from 'lucide-react';
import { mockWorkflows } from '@/lib/mock-data';

const mockExecutions = Array.from({ length: 20 }, (_, i) => {
  const workflow = mockWorkflows[i % mockWorkflows.length];
  const statuses = ['completed', 'failed', 'running'];
  const status = statuses[i % 3];
  const startTime = new Date(Date.now() - i * 600000);
  const duration = Math.floor(Math.random() * 5000 + 500);
  
  return {
    id: `exec_${i}`,
    workflowId: workflow.id,
    workflowName: workflow.name,
    status,
    startTime,
    duration: status !== 'running' ? duration : null,
    triggeredBy: 'Manual',
  };
});

export default function ExecutionsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Executions</h1>
          <p className="text-sm md:text-base text-gray-400">Monitor workflow execution history</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Executions</div>
          <div className="text-2xl md:text-3xl font-bold text-white">{mockExecutions.length}</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Completed</div>
          <div className="text-2xl md:text-3xl font-bold text-green-400">
            {mockExecutions.filter(e => e.status === 'completed').length}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Failed</div>
          <div className="text-2xl md:text-3xl font-bold text-red-400">
            {mockExecutions.filter(e => e.status === 'failed').length}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Running</div>
          <div className="text-2xl md:text-3xl font-bold text-blue-400">
            {mockExecutions.filter(e => e.status === 'running').length}
          </div>
        </Card>
      </div>
      
      {/* Executions Table */}
      <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Workflow</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400 hidden md:table-cell">Duration</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400 hidden lg:table-cell">Triggered By</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Time</th>
              </tr>
            </thead>
            <tbody>
              {mockExecutions.map((execution, i) => (
                <motion.tr
                  key={execution.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors cursor-pointer"
                >
                  <td className="py-3 px-4">
                    <div className="text-sm font-medium text-white">{execution.workflowName}</div>
                    <div className="text-xs text-gray-500">{execution.id}</div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusIndicator status={execution.status} label={execution.status} showPulse={execution.status === 'running'} />
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-400 hidden md:table-cell">
                    {execution.duration ? formatDuration(execution.duration) : '—'}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-400 hidden lg:table-cell">{execution.triggeredBy}</td>
                  <td className="py-3 px-4 text-sm text-gray-400">{formatTimestamp(execution.startTime)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
