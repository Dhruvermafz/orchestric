import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  if (ms < 3600000) return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`;
  return `${Math.floor(ms / 3600000)}h ${Math.floor((ms % 3600000) / 60000)}m`;
}

export function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function formatNumber(num) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function formatTimestamp(date) {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export function getStatusColor(status) {
  const colors = {
    success: 'text-green-400',
    completed: 'text-green-400',
    healthy: 'text-green-400',
    active: 'text-green-400',
    running: 'text-blue-400',
    pending: 'text-yellow-400',
    queued: 'text-yellow-400',
    degraded: 'text-orange-400',
    congested: 'text-orange-400',
    warning: 'text-orange-400',
    failed: 'text-red-400',
    error: 'text-red-400',
    unhealthy: 'text-red-400',
    critical: 'text-red-400',
    offline: 'text-gray-500',
    idle: 'text-gray-400',
    info: 'text-blue-400',
    debug: 'text-gray-400',
    warn: 'text-yellow-400',
    fatal: 'text-red-600',
  };
  
  return colors[status?.toLowerCase()] || 'text-gray-400';
}

export function getStatusBgColor(status) {
  const colors = {
    success: 'bg-green-500/20',
    completed: 'bg-green-500/20',
    healthy: 'bg-green-500/20',
    active: 'bg-green-500/20',
    running: 'bg-blue-500/20',
    pending: 'bg-yellow-500/20',
    queued: 'bg-yellow-500/20',
    degraded: 'bg-orange-500/20',
    congested: 'bg-orange-500/20',
    warning: 'bg-orange-500/20',
    failed: 'bg-red-500/20',
    error: 'bg-red-500/20',
    unhealthy: 'bg-red-500/20',
    critical: 'bg-red-500/20',
    offline: 'bg-gray-500/20',
    idle: 'bg-gray-500/20',
  };
  
  return colors[status?.toLowerCase()] || 'bg-gray-500/20';
}
