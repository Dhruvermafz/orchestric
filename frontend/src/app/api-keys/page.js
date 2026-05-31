'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Eye, EyeOff, Copy, Trash2 } from 'lucide-react';
import { mockApiKeys } from '@/lib/mock-data';
import { formatTimestamp } from '@/lib/utils';
import { useState } from 'react';

export default function ApiKeysPage() {
  const [revealed, setRevealed] = useState({});
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">API Keys</h1>
          <p className="text-sm md:text-base text-gray-400">Manage API authentication keys</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700"><Plus className="w-4 h-4 mr-2" />Create API Key</Button>
      </div>
      
      <div className="space-y-4">
        {mockApiKeys.map(apiKey => (
          <Card key={apiKey.id} className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2">{apiKey.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <code className="px-2 py-1 bg-gray-800 text-sm text-blue-400 rounded font-mono">
                    {revealed[apiKey.id] ? apiKey.key : apiKey.key.substring(0, 20) + '••••••••••••'}
                  </code>
                  <button onClick={() => setRevealed({...revealed, [apiKey.id]: !revealed[apiKey.id]})} className="p-1 hover:bg-gray-800 rounded">
                    {revealed[apiKey.id] ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                  </button>
                  <button className="p-1 hover:bg-gray-800 rounded"><Copy className="w-4 h-4 text-gray-400" /></button>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span>Created {formatTimestamp(apiKey.createdAt)}</span>
                  <span>•</span>
                  <span>Last used {formatTimestamp(apiKey.lastUsed)}</span>
                </div>
              </div>
              <Button variant="outline" size="sm"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
