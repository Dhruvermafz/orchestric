'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { motion } from 'framer-motion';
import { getNodeTypeById } from '@/lib/node-types';
import { cn, formatDuration, getStatusColor, getStatusBgColor } from '@/lib/utils';
import { Clock, RotateCcw, Settings, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const CustomNode = memo(({ data, selected }) => {
  const nodeType = getNodeTypeById(data.nodeTypeId);
  if (!nodeType) return null;
  
  const Icon = nodeType.icon;
  const status = data.status || 'idle';
  
  const getStatusIcon = () => {
    switch (status) {
      case 'running':
        return <Loader2 className="w-3 h-3 animate-spin" />;
      case 'success':
        return <CheckCircle2 className="w-3 h-3" />;
      case 'failed':
        return <XCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };
  
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        'relative px-4 py-3 rounded-lg border-2 bg-gray-900/90 backdrop-blur-sm',
        'min-w-[200px] transition-all duration-200',
        selected && 'ring-2 ring-blue-500 border-blue-500',
        status === 'running' && 'ring-2 ring-blue-400 border-blue-400 animate-pulse',
        status === 'success' && 'ring-2 ring-green-400 border-green-400',
        status === 'failed' && 'ring-2 ring-red-400 border-red-400',
        'border-gray-700 hover:border-gray-600'
      )}
    >
      {/* Connection Handles */}
      {nodeType.type !== 'trigger' && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 !bg-blue-500 border-2 border-gray-900"
        />
      )}
      
      {nodeType.type !== 'action' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 !bg-blue-500 border-2 border-gray-900"
        />
      )}
      
      {/* Node Header */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="p-2 rounded-md"
          style={{ backgroundColor: `${nodeType.color}20`, color: nodeType.color }}
        >
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-100 truncate">{data.label}</div>
          <div className="text-xs text-gray-500">{nodeType.label}</div>
        </div>
        {getStatusIcon() && (
          <div className={cn('p-1 rounded', getStatusBgColor(status), getStatusColor(status))}>
            {getStatusIcon()}
          </div>
        )}
      </div>
      
      {/* Node Stats */}
      {(data.executionTime || data.retryCount) && (
        <div className="flex items-center gap-3 text-xs text-gray-400 pt-2 border-t border-gray-800">
          {data.executionTime && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatDuration(data.executionTime)}</span>
            </div>
          )}
          {data.retryCount > 0 && (
            <div className="flex items-center gap-1">
              <RotateCcw className="w-3 h-3" />
              <span>{data.retryCount}</span>
            </div>
          )}
        </div>
      )}
      
      {/* Error Message */}
      {data.error && (
        <div className="mt-2 p-2 rounded bg-red-500/10 border border-red-500/20">
          <div className="text-xs text-red-400">{data.error}</div>
        </div>
      )}
      
      {/* Status Glow Effect */}
      {(status === 'running' || status === 'success' || status === 'failed') && (
        <div
          className={cn(
            'absolute inset-0 rounded-lg blur-xl -z-10 opacity-50',
            status === 'running' && 'bg-blue-500',
            status === 'success' && 'bg-green-500',
            status === 'failed' && 'bg-red-500'
          )}
        />
      )}
    </motion.div>
  );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;
