// Page component mapping for OS Mode
// Each page becomes an application that can be opened as a window

import dynamic from 'next/dynamic';

// Import all page components
const DashboardApp = dynamic(() => import('@/app/page'), { ssr: false });
const WorkflowsApp = dynamic(() => import('@/app/workflows/page'), { ssr: false });
const ExecutionsApp = dynamic(() => import('@/app/executions/page'), { ssr: false });
const WorkersApp = dynamic(() => import('@/app/workers/page'), { ssr: false });
const QueuesApp = dynamic(() => import('@/app/queues/page'), { ssr: false });
const LogsApp = dynamic(() => import('@/app/executions/logs/page'), { ssr: false });
const MonitoringApp = dynamic(() => import('@/app/monitoring/page'), { ssr: false });
const WebhooksApp = dynamic(() => import('@/app/webhooks/page'), { ssr: false });
const ApiKeysApp = dynamic(() => import('@/app/api-keys/page'), { ssr: false });
const IntegrationsApp = dynamic(() => import('@/app/integrations/page'), { ssr: false });
const IncidentsApp = dynamic(() => import('@/app/incident-center/page'), { ssr: false });
const DeadLetterApp = dynamic(() => import('@/app/dead-letter-queue/page'), { ssr: false });
const TopologyApp = dynamic(() => import('@/app/worker-topology/page'), { ssr: false });
const PlaygroundApp = dynamic(() => import('@/app/api-playground/page'), { ssr: false });
const AuditApp = dynamic(() => import('@/app/audit-timeline/page'), { ssr: false });
const SettingsApp = dynamic(() => import('@/app/settings/page'), { ssr: false });
const WorkflowBuilderApp = dynamic(() => import('@/app/workflows/builder/page'), { ssr: false });

export const appComponents = {
  'dashboard': DashboardApp,
  'workflows': WorkflowsApp,
  'executions': ExecutionsApp,
  'workers': WorkersApp,
  'queues': QueuesApp,
  'logs': LogsApp,
  'monitoring': MonitoringApp,
  'webhooks': WebhooksApp,
  'api-keys': ApiKeysApp,
  'integrations': IntegrationsApp,
  'incidents': IncidentsApp,
  'dead-letter': DeadLetterApp,
  'topology': TopologyApp,
  'playground': PlaygroundApp,
  'audit': AuditApp,
  'settings': SettingsApp,
  'workflow-builder': WorkflowBuilderApp,
};

export function getAppComponent(appId) {
  return appComponents[appId];
}
