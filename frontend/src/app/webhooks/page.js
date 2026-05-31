'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Copy, Trash2 } from 'lucide-react';
import { mockWebhooks } from '@/lib/mock-data';
import { formatTimestamp } from '@/lib/utils';

export default function WebhooksPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Webhooks</h1>
          <p className="text-sm md:text-base text-gray-400">Manage workflow webhook triggers</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700"><Plus className="w-4 h-4 mr-2" />Create Webhook</Button>
      </div>
      
      <div className="space-y-4">
        {mockWebhooks.map(webhook => (
          <Card key={webhook.id} className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2">{webhook.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <code className="px-2 py-1 bg-gray-800 text-sm text-blue-400 rounded">{webhook.url}</code>
                  <button className="p-1 hover:bg-gray-800 rounded"><Copy className="w-4 h-4 text-gray-400" /></button>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span>Last triggered {formatTimestamp(webhook.lastTriggered)}</span>
                  <span>•</span>
                  <span>{webhook.totalTriggers.toLocaleString()} total triggers</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
