// Core type definitions for Orchestrix
// These are JSDoc-style comments for better IDE support

/**
 * @typedef {'idle' | 'queued' | 'running' | 'success' | 'failed' | 'skipped'} NodeStatus
 * @typedef {'draft' | 'active' | 'paused' | 'archived'} WorkflowStatus
 * @typedef {'pending' | 'running' | 'completed' | 'failed' | 'cancelled'} ExecutionStatus
 * @typedef {'healthy' | 'degraded' | 'unhealthy' | 'offline'} WorkerStatus
 * @typedef {'normal' | 'congested' | 'critical'} QueueStatus
 * @typedef {'critical' | 'high' | 'medium' | 'low'} IncidentSeverity
 * @typedef {'debug' | 'info' | 'warn' | 'error' | 'fatal'} LogLevel
 */

// Export empty object to make this a module
export {};
