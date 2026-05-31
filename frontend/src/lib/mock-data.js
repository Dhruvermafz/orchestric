// Realistic mock data for Orchestrix
import { v4 as uuidv4 } from 'uuid';

// Current user
export const mockUser = {
  id: 'user_001',
  name: 'Alex Chen',
  email: 'alex@orchestrix.dev',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  role: 'admin',
  workspace: 'ws_prod_001',
};

// Workspace
export const mockWorkspace = {
  id: 'ws_prod_001',
  name: 'Production',
  plan: 'enterprise',
  members: 12,
  createdAt: new Date('2024-01-15'),
};

// Workflows
export const mockWorkflows = [
  {
    id: 'wf_001',
    name: 'Payment Processing Pipeline',
    description: 'Process incoming payments, validate, and trigger fulfillment',
    status: 'active',
    nodes: [],
    edges: [],
    createdAt: new Date('2024-06-01'),
    updatedAt: new Date('2024-06-15'),
    createdBy: 'Alex Chen',
    tags: ['payment', 'critical', 'production'],
    version: 3,
    executionCount: 45289,
    lastExecuted: new Date(Date.now() - 2 * 60 * 1000),
    avgExecutionTime: 342,
  },
  {
    id: 'wf_002',
    name: 'User Onboarding Automation',
    description: 'Welcome emails, setup user workspace, provision resources',
    status: 'active',
    nodes: [],
    edges: [],
    createdAt: new Date('2024-05-20'),
    updatedAt: new Date('2024-06-10'),
    createdBy: 'Sarah Kim',
    tags: ['onboarding', 'email', 'production'],
    version: 5,
    executionCount: 8934,
    lastExecuted: new Date(Date.now() - 15 * 60 * 1000),
    avgExecutionTime: 1205,
  },
  {
    id: 'wf_003',
    name: 'AI Content Moderation',
    description: 'Scan user-generated content with AI, flag violations, notify moderators',
    status: 'active',
    nodes: [],
    edges: [],
    createdAt: new Date('2024-06-05'),
    updatedAt: new Date('2024-06-18'),
    createdBy: 'Mike Johnson',
    tags: ['ai', 'moderation', 'production'],
    version: 2,
    executionCount: 123456,
    lastExecuted: new Date(Date.now() - 30 * 1000),
    avgExecutionTime: 523,
  },
  {
    id: 'wf_004',
    name: 'Data Sync & Transformation',
    description: 'Sync data from external APIs, transform, load into warehouse',
    status: 'active',
    nodes: [],
    edges: [],
    createdAt: new Date('2024-04-10'),
    updatedAt: new Date('2024-06-12'),
    createdBy: 'Alex Chen',
    tags: ['etl', 'data', 'scheduled'],
    version: 8,
    executionCount: 2847,
    lastExecuted: new Date(Date.now() - 3600 * 1000),
    avgExecutionTime: 4567,
  },
  {
    id: 'wf_005',
    name: 'Incident Alert Pipeline',
    description: 'Monitor system health, detect anomalies, create incidents, notify on-call',
    status: 'active',
    nodes: [],
    edges: [],
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-06-14'),
    createdBy: 'Sarah Kim',
    tags: ['monitoring', 'critical', 'alerts'],
    version: 12,
    executionCount: 756,
    lastExecuted: new Date(Date.now() - 600 * 1000),
    avgExecutionTime: 234,
  },
];

// Workers
export const mockWorkers = [
  {
    id: 'worker_us_east_001',
    name: 'orchestrix-worker-001',
    region: 'us-east-1',
    status: 'healthy',
    cpuUsage: 34.5,
    memoryUsage: 52.3,
    activeJobs: 3,
    totalJobsProcessed: 45678,
    uptime: 1234567,
    lastHeartbeat: new Date(),
    queues: ['default', 'high-priority', 'ai-processing'],
    version: '2.4.1',
    ip: '10.0.1.45',
  },
  {
    id: 'worker_us_east_002',
    name: 'orchestrix-worker-002',
    region: 'us-east-1',
    status: 'healthy',
    cpuUsage: 67.8,
    memoryUsage: 74.2,
    activeJobs: 8,
    totalJobsProcessed: 52341,
    uptime: 987654,
    lastHeartbeat: new Date(),
    queues: ['default', 'high-priority'],
    version: '2.4.1',
    ip: '10.0.1.46',
  },
  {
    id: 'worker_us_west_001',
    name: 'orchestrix-worker-003',
    region: 'us-west-2',
    status: 'healthy',
    cpuUsage: 23.1,
    memoryUsage: 41.7,
    activeJobs: 2,
    totalJobsProcessed: 38912,
    uptime: 2345678,
    lastHeartbeat: new Date(),
    queues: ['default', 'scheduled'],
    version: '2.4.1',
    ip: '10.1.2.33',
  },
  {
    id: 'worker_eu_west_001',
    name: 'orchestrix-worker-004',
    region: 'eu-west-1',
    status: 'degraded',
    cpuUsage: 89.2,
    memoryUsage: 91.5,
    activeJobs: 12,
    totalJobsProcessed: 67823,
    uptime: 3456789,
    lastHeartbeat: new Date(Date.now() - 45000),
    queues: ['default', 'high-priority', 'ai-processing'],
    version: '2.4.0',
    ip: '10.2.3.78',
  },
  {
    id: 'worker_ap_south_001',
    name: 'orchestrix-worker-005',
    region: 'ap-south-1',
    status: 'healthy',
    cpuUsage: 45.6,
    memoryUsage: 58.9,
    activeJobs: 5,
    totalJobsProcessed: 41234,
    uptime: 1876543,
    lastHeartbeat: new Date(),
    queues: ['default', 'scheduled'],
    version: '2.4.1',
    ip: '10.3.1.92',
  },
];

// Queues
export const mockQueues = [
  {
    id: 'queue_default',
    name: 'default',
    status: 'normal',
    waiting: 23,
    active: 15,
    completed: 234567,
    failed: 1234,
    delayed: 5,
    throughput: 142.5,
    avgProcessingTime: 456,
    workers: ['worker_us_east_001', 'worker_us_east_002', 'worker_us_west_001'],
  },
  {
    id: 'queue_high_priority',
    name: 'high-priority',
    status: 'normal',
    waiting: 3,
    active: 8,
    completed: 89234,
    failed: 234,
    delayed: 0,
    throughput: 67.8,
    avgProcessingTime: 234,
    workers: ['worker_us_east_001', 'worker_us_east_002', 'worker_eu_west_001'],
  },
  {
    id: 'queue_ai_processing',
    name: 'ai-processing',
    status: 'congested',
    waiting: 156,
    active: 12,
    completed: 45678,
    failed: 892,
    delayed: 23,
    throughput: 23.4,
    avgProcessingTime: 2345,
    workers: ['worker_us_east_001', 'worker_eu_west_001'],
  },
  {
    id: 'queue_scheduled',
    name: 'scheduled',
    status: 'normal',
    waiting: 8,
    active: 2,
    completed: 12345,
    failed: 67,
    delayed: 45,
    throughput: 5.2,
    avgProcessingTime: 3456,
    workers: ['worker_us_west_001', 'worker_ap_south_001'],
  },
];

// Incidents
export const mockIncidents = [
  {
    id: 'inc_001',
    title: 'High Memory Usage on EU Workers',
    description: 'Workers in eu-west-1 region showing sustained memory usage above 90%',
    severity: 'high',
    status: 'investigating',
    affectedWorkflows: ['wf_003'],
    affectedWorkers: ['worker_eu_west_001'],
    createdAt: new Date(Date.now() - 1800000),
    createdBy: 'System Monitor',
    assignedTo: 'Alex Chen',
    timeline: [
      {
        id: 'timeline_001',
        timestamp: new Date(Date.now() - 1800000),
        type: 'created',
        user: 'System Monitor',
        message: 'Incident created automatically',
      },
      {
        id: 'timeline_002',
        timestamp: new Date(Date.now() - 1200000),
        type: 'status_change',
        user: 'Alex Chen',
        message: 'Status changed to investigating',
      },
    ],
  },
  {
    id: 'inc_002',
    title: 'AI Processing Queue Congestion',
    description: 'AI processing queue has over 150 waiting jobs, causing delays',
    severity: 'medium',
    status: 'open',
    affectedWorkflows: ['wf_003'],
    affectedWorkers: [],
    createdAt: new Date(Date.now() - 600000),
    createdBy: 'System Monitor',
    timeline: [
      {
        id: 'timeline_003',
        timestamp: new Date(Date.now() - 600000),
        type: 'created',
        user: 'System Monitor',
        message: 'Incident created automatically',
      },
    ],
  },
];

// System Metrics (time series)
export const generateMockMetrics = (hours = 24) => {
  const metrics = [];
  const now = Date.now();
  
  for (let i = hours * 60; i >= 0; i -= 5) {
    metrics.push({
      timestamp: new Date(now - i * 60 * 1000),
      totalWorkflows: 5,
      activeWorkers: Math.floor(4 + Math.random() * 2),
      queuedJobs: Math.floor(20 + Math.random() * 100),
      failedJobs: Math.floor(Math.random() * 5),
      executionThroughput: Math.floor(100 + Math.random() * 100),
      apiRequestsPerMinute: Math.floor(500 + Math.random() * 500),
      systemUptime: 99.7 + Math.random() * 0.3,
      avgExecutionLatency: Math.floor(200 + Math.random() * 300),
    });
  }
  
  return metrics;
};

// API Keys
export const mockApiKeys = [
  {
    id: 'key_001',
    name: 'Production API Key',
    key: 'orchx_prod_********************************',
    createdAt: new Date('2024-01-15'),
    lastUsed: new Date(Date.now() - 3600000),
    permissions: ['workflows:read', 'workflows:write', 'executions:read'],
    isActive: true,
  },
  {
    id: 'key_002',
    name: 'CI/CD Pipeline Key',
    key: 'orchx_cicd_********************************',
    createdAt: new Date('2024-03-20'),
    lastUsed: new Date(Date.now() - 7200000),
    permissions: ['workflows:read', 'workflows:deploy'],
    isActive: true,
  },
];

// Webhooks
export const mockWebhooks = [
  {
    id: 'webhook_001',
    name: 'Payment Webhook',
    url: 'https://api.orchestrix.dev/webhooks/payment',
    workflowId: 'wf_001',
    secret: 'whsec_********************************',
    createdAt: new Date('2024-06-01'),
    lastTriggered: new Date(Date.now() - 120000),
    totalTriggers: 45289,
    isActive: true,
  },
];

// Audit Logs
export const mockAuditLogs = [
  {
    id: 'audit_001',
    timestamp: new Date(Date.now() - 300000),
    userId: 'user_001',
    userName: 'Alex Chen',
    action: 'workflow.updated',
    resource: 'workflow',
    resourceId: 'wf_001',
    details: { field: 'name', oldValue: 'Payment Pipeline', newValue: 'Payment Processing Pipeline' },
    ipAddress: '192.168.1.100',
  },
  {
    id: 'audit_002',
    timestamp: new Date(Date.now() - 600000),
    userId: 'user_002',
    userName: 'Sarah Kim',
    action: 'worker.restarted',
    resource: 'worker',
    resourceId: 'worker_eu_west_001',
    details: { reason: 'High memory usage' },
    ipAddress: '192.168.1.105',
  },
];

// Mock log entries
export const generateMockLogs = (executionId, count = 50) => {
  const levels = ['debug', 'info', 'warn', 'error'];
  const messages = [
    'Workflow execution started',
    'Fetching data from API',
    'Validating payload structure',
    'Transforming data format',
    'Processing with AI model',
    'Saving to database',
    'Sending notification',
    'Workflow execution completed',
    'Retrying failed operation',
    'Connection timeout, retrying...',
  ];
  
  const logs = [];
  for (let i = 0; i < count; i++) {
    logs.push({
      id: `log_${i}`,
      executionId,
      timestamp: new Date(Date.now() - (count - i) * 1000),
      level: levels[Math.floor(Math.random() * levels.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
      metadata: { step: i + 1, duration: Math.floor(Math.random() * 500) },
    });
  }
  
  return logs;
};
