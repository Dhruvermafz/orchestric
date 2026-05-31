'use client';

import { motion } from 'framer-motion';
import { useWorkflowStore } from '@/store/workflow-store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { formatTimestamp, formatNumber } from '@/lib/utils';
import { Plus, Play, Pause, Archive, Edit, MoreVertical, TrendingUp, Clock } from 'lucide-react';
import Link from 'next/link';

export default function WorkflowsPage() {
  const { workflows } = useWorkflowStore();
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Workflows</h1>
          <p className="text-sm md:text-base text-gray-400">Manage and monitor your automation workflows</p>
        </div>
        <Link href="/workflows/builder">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </Button>
        </Link>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Workflows</div>
          <div className="text-2xl md:text-3xl font-bold text-white">{workflows.length}</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Active</div>
          <div className="text-2xl md:text-3xl font-bold text-green-400">
            {workflows.filter(w => w.status === 'active').length}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Executions</div>
          <div className="text-2xl md:text-3xl font-bold text-white">
            {formatNumber(workflows.reduce((sum, w) => sum + w.executionCount, 0))}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Avg Latency</div>
          <div className="text-2xl md:text-3xl font-bold text-white">342ms</div>
        </Card>
      </div>
      
      {/* Workflows List */}
      <div className="space-y-4">
        {workflows.map((workflow, i) => (
          <motion.div
            key={workflow.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white truncate">{workflow.name}</h3>
                    <StatusIndicator status={workflow.status} label={workflow.status} />
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{workflow.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Play className="w-3 h-3" />
                      <span>{formatNumber(workflow.executionCount)} runs</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{workflow.avgExecutionTime}ms avg</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>v{workflow.version}</span>
                    </div>
                    <span>•</span>
                    <span>Last run {formatTimestamp(workflow.lastExecuted || workflow.updatedAt)}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {workflow.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="/workflows/builder">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
