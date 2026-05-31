'use client';

import { motion } from 'framer-motion';
import { MetricCard } from '@/components/shared/MetricCard';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { useMonitoringStore } from '@/store/monitoring-store';
import { useWorkflowStore } from '@/store/workflow-store';
import { mockIncidents, generateMockMetrics } from '@/lib/mock-data';
import { formatNumber, formatUptime, formatTimestamp } from '@/lib/utils';
import {
  Workflow,
  Cpu,
  Layers,
  AlertCircle,
  TrendingUp,
  Clock,
  Zap,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Link from 'next/link';

export default function Dashboard() {
  const { workers, queues } = useMonitoringStore();
  const { workflows } = useWorkflowStore();
  
  const activeWorkers = workers.filter(w => w.status === 'healthy' || w.status === 'degraded').length;
  const totalQueuedJobs = queues.reduce((sum, q) => sum + q.waiting, 0);
  const totalFailedJobs = queues.reduce((sum, q) => sum + q.failed, 0);
  const avgThroughput = queues.reduce((sum, q) => sum + q.throughput, 0);
  
  const metrics = generateMockMetrics(24);
  const recentMetrics = metrics.slice(-12);
  
  const openIncidents = mockIncidents.filter(i => i.status === 'open' || i.status === 'investigating');
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">System Overview</h1>
        <p className="text-sm md:text-base text-gray-400">Real-time orchestration metrics and system health</p>
      </div>
      
      {/* Critical Alerts */}
      {openIncidents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 md:p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex flex-col sm:flex-row items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-red-400 mb-1 text-sm md:text-base">Active Incidents</div>
            <div className="text-xs md:text-sm text-gray-300">
              {openIncidents.map(i => i.title).join(', ')}
            </div>
          </div>
          <Link href="/incident-center">
            <Button variant="outline" size="sm" className="border-red-500/20 hover:bg-red-500/10 whitespace-nowrap">
              View All
            </Button>
          </Link>
        </motion.div>
      )}
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <MetricCard
          label="Total Workflows"
          value={workflows.length}
          change="+2 this week"
          changeType="positive"
          icon={Workflow}
          iconColor="text-purple-400"
        />
        <MetricCard
          label="Active Workers"
          value={`${activeWorkers}/${workers.length}`}
          change={activeWorkers === workers.length ? 'All healthy' : '1 degraded'}
          changeType={activeWorkers === workers.length ? 'positive' : 'negative'}
          icon={Cpu}
          iconColor="text-green-400"
        />
        <MetricCard
          label="Queued Jobs"
          value={totalQueuedJobs}
          change={totalQueuedJobs > 100 ? 'High load' : 'Normal'}
          changeType={totalQueuedJobs > 100 ? 'negative' : 'positive'}
          icon={Layers}
          iconColor="text-blue-400"
        />
        <MetricCard
          label="Execution Throughput"
          value={`${avgThroughput.toFixed(1)}/s`}
          change="+15% from avg"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-cyan-400"
        />
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Execution Throughput Chart */}
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white">Execution Throughput</h3>
              <p className="text-xs md:text-sm text-gray-500">Last 6 hours</p>
            </div>
            <Activity className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={recentMetrics}>
              <defs>
                <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="timestamp" 
                stroke="#6b7280"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              />
              <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Area 
                type="monotone" 
                dataKey="executionThroughput" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorThroughput)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        
        {/* Failed Jobs Chart */}
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white">Failed Jobs</h3>
              <p className="text-xs md:text-sm text-gray-500">Last 6 hours</p>
            </div>
            <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-red-400" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={recentMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="timestamp" 
                stroke="#6b7280"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              />
              <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Line type="monotone" dataKey="failedJobs" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
      
      {/* Activity Feed & Worker Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Recent Activity */}
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-semibold text-white">Recent Workflow Executions</h3>
            <Link href="/executions">
              <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {workflows.slice(0, 5).map((workflow) => (
              <motion.div
                key={workflow.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Workflow className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{workflow.name}</div>
                    <div className="text-xs text-gray-500">
                      Last run {formatTimestamp(workflow.lastExecuted || workflow.updatedAt)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusIndicator status="success" showPulse />
                  <div className="text-xs text-gray-500">{workflow.avgExecutionTime}ms</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
        
        {/* Worker Status */}
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-semibold text-white">Worker Status</h3>
            <Link href="/workers">
              <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {workers.slice(0, 5).map((worker) => (
              <motion.div
                key={worker.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50"
              >
                <div className="flex items-center gap-3 flex-1">
                  <StatusIndicator status={worker.status} showPulse={worker.status === 'healthy'} />
                  <div>
                    <div className="text-sm font-medium text-white">{worker.name}</div>
                    <div className="text-xs text-gray-500">{worker.region}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-white">{worker.activeJobs} jobs</div>
                  <div className="text-xs text-gray-500">{worker.cpuUsage.toFixed(1)}% CPU</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
      
      {/* System Stats */}
      <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
        <h3 className="text-base md:text-lg font-semibold text-white mb-4 md:mb-6">System Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div>
            <div className="text-2xl font-bold text-white mb-1">{formatNumber(workflows.reduce((sum, w) => sum + w.executionCount, 0))}</div>
            <div className="text-sm text-gray-500">Total Executions</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">99.7%</div>
            <div className="text-sm text-gray-500">System Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">{totalFailedJobs}</div>
            <div className="text-sm text-gray-500">Failed This Hour</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">342ms</div>
            <div className="text-sm text-gray-500">Avg Latency</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
