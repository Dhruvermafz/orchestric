'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Grid3x3, List } from 'lucide-react';
import { useState } from 'react';

const integrations = [
  { id: 1, name: 'Slack', description: 'Send notifications to Slack', icon: '💬', status: 'connected', color: 'purple' },
  { id: 2, name: 'GitHub', description: 'Trigger workflows from GitHub events', icon: '🐙', status: 'connected', color: 'gray' },
  { id: 3, name: 'AWS S3', description: 'Store files in S3 buckets', icon: '☁️', status: 'available', color: 'orange' },
  { id: 4, name: 'OpenAI', description: 'AI processing with GPT models', icon: '🤖', status: 'connected', color: 'green' },
  { id: 5, name: 'SendGrid', description: 'Send transactional emails', icon: '📧', status: 'available', color: 'blue' },
  { id: 6, name: 'Stripe', description: 'Process payments', icon: '💳', status: 'available', color: 'purple' },
];

export default function IntegrationsPage() {
  const [viewMode, setViewMode] = useState('grid');
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Integrations</h1>
          <p className="text-sm md:text-base text-gray-400">Connect external services</p>
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 p-1 bg-gray-900 rounded-lg">
            <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-800 text-white' : 'text-gray-500'}`}>
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-800 text-white' : 'text-gray-500'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700"><Plus className="w-4 h-4 mr-2" />Add Integration</Button>
        </div>
      </div>
      
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6' : 'space-y-4'}>
        {integrations.map(integration => (
          <Card key={integration.id} className="p-4 md:p-6 bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{integration.icon}</div>
              <span className={`text-xs px-2 py-1 rounded ${integration.status === 'connected' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'}`}>
                {integration.status}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{integration.name}</h3>
            <p className="text-sm text-gray-400 mb-4">{integration.description}</p>
            <Button variant="outline" size="sm" className="w-full">
              {integration.status === 'connected' ? 'Configure' : 'Connect'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
